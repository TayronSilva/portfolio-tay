import nodemailer from "nodemailer";

type Req = {
  method?: string;
  url?: string;
  body?: Record<string, unknown>;
  headers?: Record<string, string | string[] | undefined>;
};
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
};

interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const str = (value: unknown) => (typeof value === "string" ? value : "");

// ---------- Anti-spam ----------
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function clientIp(req: Req): string {
  const xf = req.headers?.["x-forwarded-for"];
  if (typeof xf === "string") return xf.split(",")[0].trim();
  if (Array.isArray(xf)) return String(xf[0] || "").trim();
  const real = req.headers?.["x-real-ip"];
  if (typeof real === "string") return real.trim();
  return "unknown";
}

function rateLimitOk(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter(t => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    rateBuckets.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  // limpeza ocasional para não vazar memória entre invocações longas
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets) {
      const r = v.filter(t => now - t < RATE_WINDOW_MS);
      if (r.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, r);
    }
  }
  return true;
}

const MIN_FILL_MS = 3000;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_SUBJECT = 160;
const MAX_MESSAGE = 5000;
const MAX_LINKS = 3;

function countLinks(text: string): number {
  return (text.match(/https?:\/\//gi) || []).length;
}

const ownerEmail = () => process.env.OWNER_EMAIL || process.env.CONTACT_TO || "";

function buildEmail(data: ContactData) {
  const safeName = singleLine(data.name);
  const safeEmail = singleLine(data.email);
  const safeSubject = singleLine(data.subject);

  return {
    subject: `Novo Contato: ${safeSubject}`,
    text: `Nome: ${safeName}\nEmail: ${safeEmail}\nAssunto: ${safeSubject}\n\nMensagem:\n${data.message}`,
    html: `
      <h3>Novo contato via Portfólio</h3>
      <p><strong>Nome:</strong> ${escapeHtml(safeName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
      <p><strong>Assunto:</strong> ${escapeHtml(safeSubject)}</p>
      <br/>
      <p><strong>Mensagem:</strong></p>
      <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
    `,
    replyTo: safeEmail,
  };
}

/**
 * Envio por API (Resend): a credencial é uma chave que só pode enviar e pode
 * ser revogada a qualquer momento — nada da conta de e-mail fica guardado.
 * Sem custom domain, o remetente de teste entrega apenas para o dono da conta,
 * que aqui é justamente quem recebe as mensagens do site.
 */
async function sendWithApi(data: ContactData) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const to = ownerEmail();
  if (!to) {
    console.warn("[Email] RESEND_API_KEY set but OWNER_EMAIL is missing.");
    return false;
  }

  const { subject, text, html, replyTo } = buildEmail(data);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend respondeu ${response.status}: ${detail.slice(0, 300)}`);
  }

  return true;
}

/** Envio por SMTP (alternativa, depende de senha de app válida). */
async function sendWithSmtp(data: ContactData) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return false;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  const { subject, text, html, replyTo } = buildEmail(data);
  const safeName = singleLine(data.name).replace(/"/g, "");

  await transporter.sendMail({
    from: `"${safeName}" <${process.env.SMTP_USER}>`,
    to: ownerEmail() || process.env.SMTP_USER,
    replyTo,
    subject,
    text,
    html,
  });

  return true;
}

async function sendContactEmail(data: ContactData) {
  if (await sendWithApi(data)) return true;
  if (await sendWithSmtp(data)) return true;

  console.warn("[Email] Nenhum provedor configurado (RESEND_API_KEY ou SMTP_USER/SMTP_PASS).");
  return false;
}

export default async function handler(req: Req, res: Res) {
  const path = (req.url || "").split("?")[0];

  if (req.method === "GET" && path.endsWith("/health")) {
    return res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
  }

  if (req.method === "POST" && path.endsWith("/contact")) {
    const body = req.body || {};

    // Honeypot: campo oculto que humano não preenche. Se vier preenchido,
    // responde sucesso silencioso para não dar feedback ao bot.
    const honeypot = str(body.website).trim();
    if (honeypot) {
      return res.status(200).json({ success: true });
    }

    // Tempo mínimo de preenchimento: bots enviam instantaneamente.
    const startedAt = Number(body.startedAt);
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
      return res.status(400).json({ error: "Envio muito rápido. Tente novamente." });
    }
    if (startedAt > Date.now() + 5000) {
      return res.status(400).json({ error: "Requisição inválida." });
    }

    const ip = clientIp(req);
    if (!rateLimitOk(ip)) {
      return res.status(429).json({ error: "Muitas tentativas. Aguarde um pouco." });
    }

    const name = str(body.name).trim();
    const email = str(body.email).trim();
    const subject = str(body.subject).trim();
    const message = str(body.message).trim();

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "Preencha todos os campos." });
    }

    if (name.length > MAX_NAME || email.length > MAX_EMAIL || subject.length > MAX_SUBJECT || message.length > MAX_MESSAGE) {
      return res.status(400).json({ error: "Mensagem muito longa." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Email inválido." });
    }

    if (countLinks(message) + countLinks(subject) > MAX_LINKS) {
      return res.status(400).json({ error: "Muitos links na mensagem." });
    }

    try {
      const sent = await sendContactEmail({ name, email, subject, message });

      if (!sent) {
        return res.status(502).json({
          error: "Não consegui enviar por aqui. Me chama direto em ttayronne.dev@gmail.com.",
        });
      }

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("[Contact] Failed to send message:", error);
      return res.status(502).json({
        error: "Não consegui enviar por aqui. Me chama direto em ttayronne.dev@gmail.com.",
      });
    }
  }

  return res.status(404).json({ error: "Not found" });
}
