import nodemailer from "nodemailer";

type Req = { method?: string; url?: string; body?: Record<string, unknown> };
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
    const name = str(body.name).trim();
    const email = str(body.email).trim();
    const subject = str(body.subject).trim();
    const message = str(body.message).trim();

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "Preencha todos os campos." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Email inválido." });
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
