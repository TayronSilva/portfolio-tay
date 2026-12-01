import type { ProjectImage } from "@/data/projects";

export interface ProjectTranslation {
  tagline: string;
  stack: string[];
  role: string;
  description: string;
  case: {
    problem: string;
    solution: string;
    architecture: string;
    flow?: { title: string; body: string }[];
    learnings: string[];
    openPoints?: string[];
    links: { label: string; href: string }[];
    images?: ProjectImage[];
    demo?: {
      note: string;
      accounts: { label: string; value: string }[];
      password?: string;
    };
  };
}

export const projectTranslations: Record<string, ProjectTranslation> = {
  transveiculos: {
    tagline: "Fleet management",
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL", "REST APIs"],
    role: "Back end and data modeling",
    description: "Fleet management system with authentication, vehicle and document records, maintenance costs, and an operational dashboard.",
    case: {
      problem: "The academic project models a transportation operation where vehicles, documents, maintenance, and routes need to be tracked in one place.",
      solution: "I built a Java/Spring Boot back end with REST APIs for vehicles, drivers, and documents, Spring Security authentication, expiration alerts, and data for the operations dashboard.",
      architecture: "Spring Boot 3, Spring Security, and JPA/Hibernate with MySQL. Controller/service/repository layers, DTOs for stable API contracts, and input validation. Packaged as a traditional WAR/JAR deployment.",
      learnings: [
        "Relational modeling that can handle changing requirements, including typed document records.",
        "Clear API contracts with DTOs help prevent front-end breakage as the domain changes.",
        "Spring Security roles for admin and operator access from the start.",
      ],
      links: [{ label: "Repository (legacy)", href: "https://github.com/TayronSilva/TransVeiculos-Legacy" }],
      images: [
        { src: "/shots/transveiculos-dashboard.png", alt: "TransVeículos dashboard with fleet and driver counts, quick actions, and registration shortcuts", caption: "Dashboard with an operations overview and registration shortcuts; shown here with a new account and no fleet yet." },
        { src: "/shots/transveiculos-login.png", alt: "TransVeículos login screen with company tax ID and password fields", caption: "Company tax ID login: each company has its own account and data." },
        { src: "/shots/transveiculos-frota1.png", alt: "Vehicle form with type, make and model, plate, color, and year", caption: "Vehicle registration: core fleet details validated by the back end before saving to MySQL." },
        { src: "/shots/transveiculos-frota2.png", alt: "Vehicle form with taxes, insurance, licensing, rental, and document expiration dates", caption: "Documents and costs: tax, insurance, licensing, and expiration status for each vehicle." },
      ],
    },
  },
  "vagas-bot": {
    tagline: "Job scraper and Discord bot",
    stack: ["Node.js", "TypeScript", "Discord.js", "MongoDB", "Express", "Cheerio", "Docker"],
    role: "Back end, scraping, and deployment",
    description: "A bot for the Comunidade Juninhos Discord. A worker collects jobs from MeuPadrinho, Remotar, and Gupy, removes duplicates in MongoDB, and posts the listings. I contribute as a volunteer.",
    case: {
      problem: "Technology jobs in the Juninhos community were scattered across job boards and groups. People missed opportunities, and nobody had time to monitor every source manually.",
      solution: "A Discord bot backed by a scraping worker that checks MeuPadrinho, Remotar, and Gupy, normalizes and deduplicates listings in MongoDB, and posts formatted notifications to the community channel. It runs on Render with a configurable cron schedule.",
      architecture: "A monorepo with three parts: apps/bots (Discord.js), apps/api (Express and webhooks), and apps/worker-scraper (Cheerio and p-limit). MongoDB persistence through Mongoose, rate limiting with express-rate-limit, validation with Zod, and deployment through render.yaml (Web Service and Cron).",
      learnings: [
        "Reliable scraping: retries with p-retry, controlled concurrency with p-limit, and handling pages whose structure changes.",
        "Stable-key deduplication prevents duplicate posts and unnecessary Discord requests.",
        "Keeping the bot, API, and worker in separate processes makes deployment and scaling easier.",
      ],
      links: [],
    },
  },
  claritas: {
    tagline: "Student billing and retention",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React", "TypeScript", "Tailwind", "Solana", "JWT"],
    role: "Full stack: product, API, and front end",
    description: "A hackathon platform that turns part of the savings from tuition collection into student support grants. The navigable demo uses fictional data and records decisions for auditing.",
    case: {
      problem: "Schools lose students who struggle to pay tuition while also spending money on payment-processing fees. The savings are rarely turned into a retention program with public rules and clear records. Claritas explores a hackathon concept: turn some of those savings into grants with collective, auditable decisions. The full scope did not fit the event, but the demo is online and can be explored.",
      solution: "The system issues tuition charges, tracks payments and overdue balances, calculates net savings after operating costs, and directs a configurable share to a student support fund. Objective rules and a social score guide grant allocation. Students vote on general priorities, while a committee reviews individual cases. Solana stores audit hashes; it does not handle money.",
      architecture: "A monorepo with a NestJS back end (auth, institutions, students, charges, fund, scholarships, governance, ledger, and Solana modules) and a React + Vite front end. Prisma with PostgreSQL (Supabase), JWT roles for platform admin, finance, committee, and student, plus institution-level query isolation. A double-entry ledger records balances. Solana anchors audit hashes, with a simulated mode when no fee payer is configured. The API runs on Render and the SPA on Vercel.",
      flow: [
        { title: "Issue tuition charges", body: "Finance staff create charges in batches by term. Each student gets a unique reference, amount, and due date. The billing screen shows pending, paid, and overdue charges with a payment link for each one." },
        { title: "Calculate savings", body: "Using active accounts and entered costs (settlement fees, variable costs, and per-student fees), the system estimates operating savings. That figure feeds the fund." },
        { title: "Allocate the fund", body: "A configurable share of net savings (30% by default) becomes the student support budget for that period." },
        { title: "Set priorities", body: "Students vote on general priorities and percentages. Individual cases go to a committee under objective rules. Each decision creates an audit record." },
        { title: "Distribute and audit", body: "Grants are allocated by priority band and recorded in the double-entry ledger. The impact dashboard shows distributed funds, students supported, and account balances." },
        { title: "Student portal", body: "Students can see current tuition, open invoices, documents, their fund account, and a place to submit supporting documents." },
      ],
      learnings: [
        "Financial rules need precise definitions: agreeing on net savings before coding prevented rework across several screens.",
        "Using blockchain as an audit proof, not a bank, kept the concept understandable and the demo cost-free.",
        "Institution-level data isolation is easier to enforce when it is part of every query from day one.",
        "A double-entry ledger gives every screen a balance history that can be reconciled.",
      ],
      openPoints: [
        "The Solana layer is simulated in the demo. Without a fee payer, the hash is generated but not sent to devnet.",
        "There is no live payment provider integration; payment links are generated, but payments are marked manually.",
        "Student document uploads do not yet have automated validation.",
        "PDF reports and email notifications were outside the hackathon scope.",
      ],
      links: [
        { label: "Live demo", href: "https://frontend-theta-three-83.vercel.app" },
        { label: "Repository", href: "https://github.com/TayronSilva/Claritas" },
      ],
      demo: {
        note: "Demo environment with fictional data. Use one of the accounts below. If the overview looks empty, select Universidade Claritas from the institution menu.",
        accounts: [
          { label: "Admin", value: "admin@claritas.app" },
          { label: "Finance", value: "financeiro@claritas.edu.br" },
          { label: "Committee", value: "comite@claritas.edu.br" },
          { label: "Student", value: "aluno1@claritas.edu.br" },
        ],
        password: "claritas123",
      },
      images: [
        { src: "/shots/claritas-visao-geral.png", alt: "Claritas overview dashboard with active students, collections, net savings, and fund totals", caption: "Overview: active accounts, receivables, net savings for the period, and the amount allocated to the fund." },
        { src: "/shots/claritas-cobrancas.png", alt: "Claritas billing screen with charge totals by status and a list of tuition charges", caption: "Billing: batch charge creation, status tracking, and a payment link for each student." },
        { src: "/shots/claritas-fundo.png", alt: "Student support fund with accumulated, distributed, reserved, and available budgets", caption: "Student support fund: the simulator applies operating costs and turns the resulting savings into a budget." },
        { src: "/shots/claritas-governanca.png", alt: "Fund governance screen with a proposal, votes, and audit trail", caption: "Governance: a percentage proposal with recorded votes and audit hashes." },
        { src: "/shots/claritas-portal.png", alt: "Claritas student portal with current tuition, invoices, grant, and fund balance", caption: "Student portal: tuition, invoices, documents, and fund balance in one place." },
      ],
    },
  },
  "bode-code": {
    tagline: "Technology education",
    stack: ["Java", "Data modeling", "System integration"],
    role: "Development and presentation",
    description: "Two CEFET/RJ projects presented at SEPEX: a Java/MySQL hospital inventory system and Bode Code, a platform connecting student entrepreneurs and investors.",
    case: {
      problem: "At CEFET/RJ, we wanted practical software projects to present to the academic community. I took part in two SEPEX projects in 2023 and 2024.",
      solution: "In 2023, I built a Java + MySQL hospital inventory system for invoices, product records, stock movement, and search. In 2024, Bode Code connected students with business ideas to potential investors through a team or individual CRUD workflow. Both projects were presented to a review panel at SEPEX.",
      architecture: "Java/Swing for the desktop interface, JDBC for data access, and PDF invoice generation. Relational models for hospital inventory and investor-to-founder matching.",
      learnings: [
        "Working as a team and presenting technical choices to a review panel.",
        "Modeling data for a concrete domain such as hospital inventory.",
        "Explaining technical decisions to a non-technical audience.",
      ],
      links: [],
    },
  },
  taebot: {
    tagline: "Multi-purpose WhatsApp bot",
    stack: ["Node.js", "Baileys", "WhatsApp Web", "ffmpeg", "Gemini", "OpenAI", "@xenova/transformers"],
    role: "Built independently",
    description: "A modular WhatsApp bot framework built on Baileys, with around 150 permission-based commands, animated stickers, downloads, local Whisper transcription, and optional Gemini/OpenAI integrations. Used by me and a small group of friends.",
    case: {
      problem: "My friends and I wanted animated stickers, downloads, and utilities that public bots did not offer, without relying on paid or unreliable services.",
      solution: "A modular Baileys framework with commands grouped by owner/admin/member permissions, animated stickers through ffmpeg and webpmux, direct downloads, local Whisper transcription (@xenova/transformers), and optional Gemini/OpenAI integrations. It uses JSON persistence and an in-memory cache.",
      architecture: "Node.js runtime (>=22.8). connection.js opens the WhatsApp session; loader.js registers listeners with error handling; the message middleware filters stale events and provides helpers; dynamicCommand checks the prefix and permissions before dispatch. Services live in src/services for Baileys, ffmpeg, Gemini, downloads, and sticker tools.",
      learnings: [
        "A file-based command layout is easier to extend than a large switch statement.",
        "Baileys session handling needs reconnect logic and event throttling to reduce ban risk.",
        "Local Whisper transcription avoids API costs and keeps audio private.",
      ],
      links: [],
    },
  },
};
