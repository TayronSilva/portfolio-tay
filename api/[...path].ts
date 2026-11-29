import nodemailer from "nodemailer";

type Req = { method?: string; url?: string; body?: Record<string, unknown> };
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const str = (value: unknown) => (typeof value === "string" ? value : "");

async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("[Email] SMTP not configured. Skipping email sending.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  const safeName = singleLine(data.name);
  const safeEmail = singleLine(data.email);
  const safeSubject = singleLine(data.subject);

  await transporter.sendMail({
    from: `"${safeName.replace(/"/g, "")}" <${process.env.SMTP_USER}>`,
    to: process.env.OWNER_EMAIL || process.env.SMTP_USER,
    replyTo: safeEmail,
    subject: `Novo Contato: ${safeSubject}`,
    text: `Nome: ${safeName}\nEmail: ${safeEmail}\n\nMensagem:\n${data.message}`,
    html: `
      <h3>Novo contato via Portfólio</h3>
      <p><strong>Nome:</strong> ${escapeHtml(safeName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
      <p><strong>Assunto:</strong> ${escapeHtml(safeSubject)}</p>
      <br/>
      <p><strong>Mensagem:</strong></p>
      <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
    `,
  });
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
      await sendContactEmail({ name, email, subject, message });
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
