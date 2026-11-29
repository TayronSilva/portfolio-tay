export type ProjectStatus = string | null;

export interface ProjectCase {
  problem: string;
  solution: string;
  architecture: string;
  learnings: string[];
  links: { label: string; href: string }[];
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  description: string;
  stack: string[];
  href: string | null;
  case: ProjectCase;
}

export const projects: Project[] = [
  {
    slug: "vagas-bot",
    index: "01",
    name: "Vagas Bot",
    tagline: "Scraper + bot Discord",
    status: "online · voluntário",
    description:
      "Bot e scraper que capturam vagas de tecnologia em portais (MeuPadrinho, Remotar, Gupy), deduplicam no MongoDB e enviam notificações formatadas no Discord da comunidade Juninhos, onde atuo voluntariamente. Arquitetura em monorepo (bot, API e worker de scraping) com deploy no Render.",
    stack: ["Node.js", "TypeScript", "Discord.js", "MongoDB", "Express", "Cheerio", "Docker"],
    href: "https://github.com/comunidade-juninhos/vagas-bot",
    case: {
      problem:
        "Na comunidade Juninhos, as vagas de tecnologia chegavam dispersas por vários portais e grupos. Muita gente perdia oportunidade por não estar no lugar certo na hora certa, e ninguém tinha tempo de monitorar tudo manualmente.",
      solution:
        "Um bot de Discord alimentado por um worker de scraping que varre MeuPadrinho, Remotar e Gupy, normaliza e deduplica as vagas no MongoDB e dispara a notificação formatada no canal da comunidade. O deploy roda no Render com cron, e o intervalo é configurável.",
      architecture:
        "Monorepo com três partes: apps/bots (Discord.js), apps/api (Express + webhooks) e apps/worker-scraper (cheerio + p-limit). Persistência em MongoDB via Mongoose, rate limiting com express-rate-limit, validação com Zod. Deploy via render.yaml (Web Service + Cron).",
      learnings: [
        "Scraping resiliente: retry com p-retry, concorrência controlada com p-limit e tratamento de páginas que mudam de estrutura.",
        "Deduplicação por chave estável evita spam no canal e economiza chamadas ao Discord.",
        "Separar bot, API e worker em processos distintos simplifica deploy e escala.",
      ],
      links: [
        { label: "Repositório", href: "https://github.com/comunidade-juninhos/vagas-bot" },
      ],
    },
  },
  {
    slug: "taebot",
    index: "02",
    name: "TaeBot",
    tagline: "Bot de WhatsApp multifunções",
    status: "em uso pessoal",
    description:
      "Framework modular de bot para WhatsApp sobre Baileys, com ~150 comandos organizados por permissão (dono, admin, membro), stickers animados, downloads, transcrição local com Whisper e integrações com Gemini/OpenAI. Usado por mim e amigos próximos.",
    stack: ["Node.js", "Baileys", "WhatsApp Web", "ffmpeg", "Gemini", "OpenAI", "@xenova/transformers"],
    href: null,
    case: {
      problem:
        "Eu e meu grupo de amigos queríamos um bot de WhatsApp com figurinhas animadas, downloads e utilidades que os bots públicos não ofereciam — e que rodasse sem depender de serviços pagos ou instáveis.",
      solution:
        "Um framework modular sobre Baileys com comandos organizados por pasta (owner/admin/member), stickers animados via ffmpeg e webpmux, downloads diretos, transcrição local com Whisper (@xenova/transformers) e integrações opcionais com Gemini/OpenAI. Persistência em JSON e cache em memória.",
      architecture:
        "Runtime Node.js (>=22.8). connection.js abre a sessão WhatsApp, loader.js registra listeners com tratamento de erro, middlewares/onMesssagesUpsert filtra eventos stale e injeta helpers, dynamicCommand valida prefixo/permissão e despacha. Serviços em src/services (baileys, ffmpeg, gemini-api, direct-downloads, sound-sticker, sticker-learning).",
      learnings: [
        "Arquitetura file-oriented (um arquivo por comando) escala melhor do que switch/case gigantes.",
        "Gestão de sessão Baileys: reconnect, badMacHandler e throttling de eventos para reduzir risco de ban.",
        "Transcrição local com Whisper elimina custo de API e mantém privacidade.",
      ],
      links: [],
    },
  },
  {
    slug: "transveiculos",
    index: "03",
    name: "TransVeículos",
    tagline: "Gestão de frotas",
    status: "concluído",
    description:
      "Sistema de gestão de frotas com modelagem de banco de dados, autenticação, controle de documentos veiculares, gestão logística e dashboards operacionais.",
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL", "REST"],
    href: "https://github.com/TayronSilva/TransVeiculos-Legacy",
    case: {
      problem:
        "Empresas de transporte precisavam controlar veículos, documentos (CNH, CRLV), manutenções e rotas em planilhas e papéis, com alto risco de vencimento de documentos e retrabalho.",
      solution:
        "Backend em Java/Spring Boot com APIs REST para cadastro de veículos, motoristas e documentos, autenticação com Spring Security, alertas de vencimento e dashboards operacionais para a gestão logística.",
      architecture:
        "Spring Boot 3 + Spring Security + JPA/Hibernate sobre MySQL. Camadas controller/service/repository, DTOs para contrato de API estável, validação de entrada. Deploy tradicional (war/jar).",
      learnings: [
        "Modelagem relacional pensada para mudanças de escopo: campos de documento genéricos com tipo.",
        "Contrato de API claro (DTOs) evita quebra no front quando o domínio muda.",
        "Spring Security com roles por perfil (admin/operador) desde o início.",
      ],
      links: [
        { label: "Repositório (legacy)", href: "https://github.com/TayronSilva/TransVeiculos-Legacy" },
      ],
    },
  },
  {
    slug: "vantage-ecommerce",
    index: "04",
    name: "Vantage E-commerce",
    tagline: "Full-stack · pagamentos",
    status: "concluído",
    description:
      "Plataforma de e-commerce full-stack com integração de pagamentos (PIX, cartão e boleto), autenticação JWT, painel administrativo e controle de estoque.",
    stack: ["NestJS", "React", "TypeScript", "Prisma", "PostgreSQL", "Mercado Pago"],
    href: "https://github.com/TayronSilva/vantage-ecommerce",
    case: {
      problem:
        "Pequenos lojistas precisavam de uma loja online com checkout real (PIX, cartão e boleto) e painel de gestão, sem depender de plataformas SaaS caras e pouco flexíveis.",
      solution:
        "Backend NestJS com Prisma/PostgreSQL, autenticação JWT, integração com Mercado Pago para os três meios de pagamento, painel administrativo em React/TypeScript e controle de estoque com baixa automática no pedido.",
      architecture:
        "Monorepo: API NestJS (módulos por domínio: auth, products, orders, payments, admin) + front React/TypeScript. Prisma ORM com migrations, webhooks do Mercado Pago para confirmação de pagamento, estoque transacional.",
      learnings: [
        "Webhooks de pagamento exigem idempotência: a mesma notificação pode chegar mais de uma vez.",
        "Separar domínio de pagamento do domínio de pedido simplifica testes e evolução.",
        "Prisma + migrations versionadas dão segurança em mudanças de schema.",
      ],
      links: [
        { label: "Repositório", href: "https://github.com/TayronSilva/vantage-ecommerce" },
      ],
    },
  },
  {
    slug: "bode-code",
    index: "05",
    name: "Bode Code",
    tagline: "Educação em tecnologia",
    status: null,
    description:
      "Projetos desenvolvidos durante a formação técnica no CEFET/RJ e apresentados na SEPEX por dois anos consecutivos: um sistema de almoxarifado hospitalar em Java/MySQL (2023) e o Bode Code, que conectava investidores e empreendedores no ambiente escolar (2024).",
    stack: ["Java", "modelagem de dados", "integração de sistemas"],
    href: null,
    case: {
      problem:
        "No CEFET/RJ, faltava um projeto prático que conectasse estudantes à realidade de desenvolvimento de software, com apresentação para a comunidade acadêmica. Em 2023 e 2024 participei de dois projetos na SEPEX.",
      solution:
        "Em 2023: sistema de almoxarifado hospitalar em Java + MySQL — emissão de nota fiscal, cadastro de produtos, entrada e saída de estoque e consulta. Em 2024: Bode Code, projeto que conectava investidores e empreendedores no ambiente escolar, em formato de CRUD com equipes ou trabalho solo. Ambos apresentados e defendidos na SEPEX.",
      architecture:
        "Java/Swing para a interface desktop, camada de acesso a dados com JDBC, geração de notas fiscais em PDF. Modelagem relacional para o domínio de almoxarifado e para o matching investidor/empreendedor.",
      learnings: [
        "Trabalho em equipe e defesa técnica perante banca.",
        "Modelagem de dados para um domínio real (almoxarifado hospitalar).",
        "Comunicação de decisões técnicas para público não-técnico.",
      ],
      links: [],
    },
  },
];