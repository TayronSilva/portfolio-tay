# Portfolio - Tayronne Silva

Este é o meu portfólio pessoal, desenvolvido para apresentar meus projetos e habilidades como desenvolvedor backend.


## 📬 Contato
- **LinkedIn:** [Tayronne Silva](https://www.linkedin.com/in/tayronne-silva/)
- **GitHub:** [TayronSilva](https://github.com/TayronSilva)

## ✉️ Formulário de contato

O formulário chama `POST /api/contact` (`api/[...path].ts`), que tenta enviar nesta ordem:

1. **API de e-mail (Resend)** — basta `RESEND_API_KEY`.
2. **SMTP** — usa `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` e `SMTP_SECURE`.

| Variável | Para que serve |
| --- | --- |
| `RESEND_API_KEY` | chave de envio do Resend (recomendado: não guarda senha de e-mail) |
| `CONTACT_FROM` | remetente exibido (padrão: `onboarding@resend.dev`) |
| `OWNER_EMAIL` | e-mail que recebe as mensagens |
| `SMTP_*` | alternativa por SMTP, exige senha de app válida |

Sem nenhum provedor configurado a API responde 502 e o site abre o cliente de e-mail do
visitante com a mensagem já preenchida — nenhuma mensagem fica sem caminho de envio.

> No modo de teste do Resend (remetente `onboarding@resend.dev`, sem domínio verificado),
o envio só é entregue para o e-mail dono da conta — que aqui é o próprio `OWNER_EMAIL`.
Para responder a qualquer destinatário, verifique um domínio no Resend e ajuste `CONTACT_FROM`.

---
*Este é um projeto em constante evolução.*
