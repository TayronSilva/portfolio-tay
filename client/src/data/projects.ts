export type ProjectStatus = string | null;

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCase {
  problem: string;
  solution: string;
  architecture: string;
  /** Passo a passo de como o produto funciona, quando fizer sentido. */
  flow?: { title: string; body: string }[];
  learnings: string[];
  /** O que ficou de fora ou ainda é simulado — transparência pesa mais que hype. */
  openPoints?: string[];
  links: { label: string; href: string }[];
  images?: ProjectImage[];
  demo?: { note: string; credentials: { label: string; value: string }[] };
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  description: string;
  role: string;
  period: string;
  stack: string[];
  href: string | null;
  site?: string | null;
  case: ProjectCase;
}

export const projects: Project[] = [
  {
    slug: "transveiculos",
    index: "01",
    name: "TransVeículos",
    tagline: "Gestão de frotas",
    status: "Concluído",
    role: "Backend e modelagem de dados",
    period: "Projeto acadêmico · 2024",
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
      images: [
        {
          src: "/shots/transveiculos-dashboard.png",
          alt: "Dashboard do TransVeículos com totais de frotas, motoristas e entregas, ações rápidas e atalhos de cadastro",
          caption:
            "Dashboard: visão geral da operação e atalhos de cadastro — aqui com uma conta recém-criada, ainda sem frotas.",
        },
        {
          src: "/shots/transveiculos-login.png",
          alt: "Tela de login do TransVeículos com campos de CNPJ e senha",
          caption:
            "Login por CNPJ: cada empresa entra com a própria conta e enxerga apenas os próprios dados.",
        },
        {
          src: "/shots/transveiculos-frota1.png",
          alt: "Formulário de cadastro de frota com tipo, marca/modelo, placa, cor e ano do veículo",
          caption:
            "Cadastro de veículo: dados básicos da frota, validados no backend antes de gravar no MySQL.",
        },
        {
          src: "/shots/transveiculos-frota2.png",
          alt: "Segunda parte do formulário de frota com IPVA, seguro, licenciamento, DPvat, aluguel e vencimento da documentação",
          caption:
            "Documentação e custos: IPVA, seguro, licenciamento e vencimento, cada um com status calculado.",
        },
      ],
    },
  },
  {
    slug: "vagas-bot",
    index: "02",
    name: "Vagas Bot",
    tagline: "Scraper + bot Discord",
    status: "Em produção · voluntário",
    role: "Backend, scraping e deploy",
    period: "Comunidade Juninhos · 2025–atual",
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
    slug: "claritas",
    index: "03",
    name: "Claritas",
    tagline: "Arrecadação e permanência estudantil",
    status: "Hackathon · demo no ar",
    role: "Full-stack (produto, API e front)",
    period: "Projeto de hackathon · 2026",
    description:
      "Plataforma que pega a economia gerada na cobrança das mensalidades e devolve isso como bolsa de permanência estudantil, com regra de distribuição pública e trilha de auditoria na Solana. Monorepo NestJS + React, rodando de verdade com mil alunos de demonstração.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React", "TypeScript", "Tailwind", "Solana", "JWT"],
    href: "https://github.com/TayronSilva/Claritas",
    site: "https://frontend-theta-three-83.vercel.app",
    case: {
      problem:
        "Instituições de ensino perdem alunos por dificuldade financeira e, ao mesmo tempo, queimam dinheiro em taxas bancárias na cobrança das mensalidades. O valor que sobra dessa operação não vira política de permanência: fica espalhado em planilhas, sem regra pública e sem prestação de contas. O Claritas foi construído para um hackathon com esse recorte: transformar a economia da própria cobrança em bolsa, com a decisão de como distribuir sendo coletiva e auditável. Não deu tempo de concluir tudo dentro do prazo do evento, mas o produto ficou de pé — o site está no ar e dá para entrar e navegar.",
      solution:
        "O sistema fecha o ciclo inteiro: emite as mensalidades por período, acompanha pagamento e inadimplência, calcula a economia líquida (o que a instituição pagaria de tarifa hoje menos o custo real da operação) e repassa um percentual dessa economia para um fundo de permanência. Esse fundo é distribuído como bolsa seguindo um score social e regras objetivas, com propostas votadas por estudantes e comitê para os casos individuais. Cada decisão relevante deixa um hash ancorado na Solana: a blockchain aqui não guarda dinheiro, guarda prova de que a regra foi cumprida.",
      architecture:
        "Monorepo com backend NestJS (módulos de auth, institutions, students, charges, fund, scholarships, governance, ledger e solana) e frontend React + Vite. Prisma sobre PostgreSQL (Supabase), autenticação JWT com papéis (PLATFORM_ADMIN, financeiro, comitê e aluno) e isolamento por instituição em toda query. O dinheiro anda em ledger de dupla entrada (débito e crédito se anulam por conta), e a camada Solana guarda apenas âncoras de auditoria, com modo simulado quando não há fee payer configurado. Deploy: API no Render, SPA na Vercel.",
      flow: [
        {
          title: "Emissão das mensalidades",
          body: "Por período, o financeiro gera as cobranças em lote: cada aluno recebe uma referência única, valor e vencimento. A tela de cobranças mostra pendente, pago e vencido, com link de pagamento por cobrança.",
        },
        {
          title: "Cálculo da economia",
          body: "Com a carteira ativa e os custos informados (tarifa por liquidação, custo variável, taxa por aluno), o sistema calcula quanto a instituição deixaria de gastar. É esse número — não uma meta inventada — que alimenta o fundo.",
        },
        {
          title: "Repasse ao fundo",
          body: "Um percentual configurável da economia líquida (30% por padrão) vira orçamento do fundo de permanência, registrado por período e visível para todos.",
        },
        {
          title: "Governança",
          body: "Propostas de prioridade e percentual são votadas pelos estudantes; casos individuais nunca entram em votação popular e passam por comitê com regra objetiva. Cada decisão gera um registro ancorado na rede.",
        },
        {
          title: "Distribuição e auditoria",
          body: "O fundo é distribuído em bolsas por faixa de prioridade. Tudo cai no ledger de dupla entrada e no painel de impacto, que mostra total distribuído, alunos beneficiados e saldo por conta.",
        },
        {
          title: "Portal do aluno",
          body: "O estudante entra com o próprio login e vê mensalidade atual, faturas em aberto, documentos, carteira do fundo e um espaço para enviar comprovantes.",
        },
      ],
      learnings: [
        "Regra de negócio financeira não perdoa ambiguidade: definir o que é 'economia líquida' antes de codar evitou retrabalho em três telas.",
        "Blockchain como prova, não como banco: ancorar só o hash da decisão manteve o custo em zero e o produto compreensível.",
        "Isolamento por instituição desde a primeira query — multi-tenant depois é refatoração dolorida.",
        "Ledger de dupla entrada dá um histórico que qualquer tela consegue reconciliar, em vez de saldos espalhados.",
      ],
      openPoints: [
        "A camada Solana roda em modo simulado na demo: sem fee payer configurado, a âncora é gerada mas não é enviada para a devnet.",
        "Não há integração com PSP real — o link de pagamento é gerado, mas a baixa é manual.",
        "O envio de comprovantes pelo portal ainda não passa por validação automática.",
        "Ficou fora do prazo do hackathon: relatório exportável em PDF e notificações por e-mail.",
      ],
      links: [
        { label: "Site no ar", href: "https://frontend-theta-three-83.vercel.app" },
        { label: "Repositório", href: "https://github.com/TayronSilva/Claritas" },
      ],
      demo: {
        note: "Ambiente de demonstração com dados fictícios. Entre com uma das contas abaixo — se a visão geral aparecer quase vazia, troque a instituição no seletor do topo para Universidade Claritas.",
        credentials: [
          { label: "Admin", value: "admin@claritas.app" },
          { label: "Financeiro", value: "financeiro@claritas.edu.br" },
          { label: "Comitê", value: "comite@claritas.edu.br" },
          { label: "Aluno", value: "aluno1@claritas.edu.br" },
          { label: "Senha (todas)", value: "claritas123" },
        ],
      },
      images: [
        {
          src: "/shots/claritas-visao-geral.png",
          alt: "Painel de visão geral do Claritas com alunos ativos, arrecadação, economia líquida e fundo por período",
          caption:
            "Visão geral: carteira ativa, valores a receber, economia líquida do período e o que já foi repassado ao fundo.",
        },
        {
          src: "/shots/claritas-cobrancas.png",
          alt: "Tela de cobranças do Claritas com totais por status e lista de mensalidades emitidas",
          caption:
            "Cobranças: emissão mensal em lote, status por cobrança e link de pagamento por aluno.",
        },
        {
          src: "/shots/claritas-fundo.png",
          alt: "Tela do fundo de permanência com orçamento acumulado, distribuído, reservado e disponível",
          caption:
            "Fundo de permanência: o simulador aplica os custos reais e transforma a economia em orçamento do fundo.",
        },
        {
          src: "/shots/claritas-governanca.png",
          alt: "Tela de governança do fundo com proposta em votação, votos a favor e contra e trilha de auditoria",
          caption:
            "Governança: proposta de percentual em votação, com votos registrados e trilha de hashes ancorados.",
        },
        {
          src: "/shots/claritas-portal.png",
          alt: "Portal do aluno do Claritas com mensalidade atual, faturas, bolsa e carteira do fundo",
          caption:
            "Portal do aluno: mensalidade, faturas, comprovantes e saldo do fundo no mesmo lugar.",
        },
      ],
    },
  },
  {
    slug: "bode-code",
    index: "04",
    name: "Bode Code",
    tagline: "Educação em tecnologia",
    status: "Acadêmico",
    role: "Desenvolvimento e apresentação",
    period: "CEFET/RJ · SEPEX 2023 e 2024",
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
  {
    slug: "taebot",
    index: "05",
    name: "TaeBot",
    tagline: "Bot de WhatsApp multifunções",
    status: "Uso pessoal",
    role: "Projeto pessoal, do zero",
    period: "Uso pessoal · 2024–atual",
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
];
