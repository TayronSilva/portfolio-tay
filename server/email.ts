import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/** Remove quebras de linha e escapa HTML para não injetar marcação no e-mail. */
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("[Email] SMTP not configured. Skipping email sending.");
    return;
  }

  const safeName = singleLine(data.name);
  const safeSubject = singleLine(data.subject);
  const safeEmail = singleLine(data.email);

  const mailOptions = {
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
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("[Email] Contact email sent successfully");
  } catch (error) {
    console.error("[Email] Failed to send email:", error);
  }
}
