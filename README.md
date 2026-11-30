# Portfolio - Tayronne Silva

Este é o meu portfólio pessoal, desenvolvido para apresentar meus projetos e habilidades como desenvolvedor backend.


## 📬 Contato
- **LinkedIn:** [Tayronne Silva](https://www.linkedin.com/in/tayronne-silva/)
- **GitHub:** [TayronSilva](https://github.com/TayronSilva)

## ✉️ Formulário de contato

O formulário chama `POST /api/contact`, que envia o e-mail por SMTP (`api/[...path].ts`).
Para funcionar em produção, configure na Vercel:

| Variável | Exemplo |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | `ttayronne.dev@gmail.com` |
| `SMTP_PASS` | senha de app do Gmail |
| `SMTP_SECURE` | `false` |
| `OWNER_EMAIL` | e-mail que recebe as mensagens |

Sem essas variáveis a API responde 502 e o site abre o cliente de e-mail do visitante
com a mensagem já preenchida — nenhuma mensagem fica sem caminho de envio.

---
*Este é um projeto em constante evolução.*
