import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "pt" | "en";

const messages = {
  pt: {
    nav: { projects: "Projetos", work: "O que faço", about: "Sobre", tools: "Ferramentas", contact: "Contato", talk: "Conversar" },
    language: { switch: "Mudar idioma para inglês", code: "EN" },
    theme: { light: "Ativar tema claro", dark: "Ativar tema escuro" },
    menu: { open: "Abrir menu", close: "Fechar menu" },
    home: {
      location: "Tayronne Silva · Mesquita, RJ",
      headline: "Desenvolvedor back-end com foco em Java.",
      intro: "Desenvolvo APIs e sistemas com Java e Spring Boot. Aqui mostro projetos acadêmicos, voluntários e pessoais, o que fiz em cada um e como foram construídos.",
      opportunity: "Aberto a oportunidades em back-end Java",
      projects: "Projetos",
      projectsIntro: "Minha responsabilidade, as tecnologias e o contexto de cada trabalho.",
      role: "Minha atuação:",
      technologies: "Tecnologias:",
      details: "Ver detalhes",
      site: "Site",
      code: "Código",
      repositories: "Todos os repositórios",
      work: "O que faço",
      toolGroups: { backend: "Back-end", data: "Dados", tools: "Ferramentas" },
      capabilities: [
        { title: "APIs e back-end", detail: "Java, Spring Boot, autenticação e APIs REST." },
        { title: "Dados e regras", detail: "Modelagem relacional e fluxos de negócio claros." },
        { title: "Entrega em equipe", detail: "Git, organização de tarefas e apoio em deploys." },
      ],
      about: "Sobre mim",
      aboutEducation: "Sou técnico em Informática pelo CEFET/RJ. Apresentei projetos na SEPEX em 2023 e 2024, incluindo um sistema de almoxarifado hospitalar em Java e MySQL.",
      aboutVolunteer: "Na Comunidade Juninhos, atuo como líder voluntário: organizo tarefas das squads e apoio deploys. O Vagas Bot é um dos projetos que mantenho para a comunidade.",
      aboutFinance: "Também trabalho como consultor financeiro na prefeitura de Nilópolis, com análise de dados fiscais e processos.",
      remote: "Mesquita, Rio de Janeiro · trabalho remoto",
      tools: "Ferramentas",
      contact: "Contato",
      contactIntro: "Estou aberto a oportunidades em back-end Java. Pode me chamar por e-mail ou LinkedIn.",
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      resume: "Baixar currículo",
      sendMessage: "Enviar mensagem",
      name: "Nome",
      subject: "Assunto",
      message: "Mensagem",
      namePlaceholder: "Seu nome",
      emailPlaceholder: "voce@empresa.com",
      subjectPlaceholder: "Oportunidade, projeto, dúvida",
      messagePlaceholder: "Escreva sua mensagem.",
      sending: "Enviando…",
      sent: "Mensagem enviada. Obrigado pelo contato!",
      fillFields: "Preencha todos os campos",
      sendFailed: "O envio pelo site falhou. Abri seu e-mail com a mensagem pronta.",
      top: "Voltar ao topo",
      notFound: "Projeto não encontrado",
    },
    project: {
      back: "Voltar aos projetos",
      openSite: "Abrir o site",
      code: "Código",
      talk: "Conversar",
      role: "Papel",
      stack: "Ferramentas",
      nextCase: "Neste projeto",
      talkAboutProject: "Falar sobre este projeto",
      problem: "O problema",
      solution: "A solução",
      howItWorks: "Como funciona",
      architecture: "Como foi construído",
      screens: "Telas",
      clickScreens: "Selecione uma tela para ampliar. Use as setas do teclado para navegar.",
      learnings: "O que aprendi",
      openPoints: "O que falta",
      openPointsIntro: "Pontos que ainda estão em desenvolvimento ou usam dados simulados.",
      tryDemo: "Experimentar a demonstração",
      demo: "Demonstração",
      password: "Senha (todas as contas)",
      amplify: "Ampliar imagem",
      enlarged: "Ampliar",
      accountCopied: "Conta copiada",
      copyAccount: "Copiar e-mail da conta",
      passwordCopied: "Senha copiada",
      copyPassword: "Copiar senha das contas",
      projectNotFound: "Este projeto não está no portfólio. O endereço pode estar incorreto.",
      backToPortfolio: "Voltar ao portfólio",
      pageNotFound: "Essa página saiu do ar.",
      pageNotFoundDetail: "O endereço não existe ou foi movido. Os projetos continuam no lugar.",
      home: "Voltar ao início",
      wantToTalk: "Quer saber mais sobre o projeto?",
      canExplain: "Posso explicar as escolhas técnicas, os desafios e o que aprendi durante o desenvolvimento.",
      otherProjects: "Outros projetos",
      repository: "Repositório",
      liveSite: "Site no ar",
      lightbox: { fit: "Caber na tela", actual: "Ver no tamanho real", close: "Fechar imagem", previous: "Imagem anterior", next: "Próxima imagem", touch: "Toque na imagem para", click: "Clique na imagem para" },
    },
  },
  en: {
    nav: { projects: "Projects", work: "What I do", about: "About", tools: "Tools", contact: "Contact", talk: "Get in touch" },
    language: { switch: "Mudar idioma para português", code: "PT" },
    theme: { light: "Switch to light theme", dark: "Switch to dark theme" },
    menu: { open: "Open menu", close: "Close menu" },
    home: {
      location: "Tayronne Silva · Mesquita, RJ, Brazil",
      headline: "Back-end developer focused on Java.",
      intro: "I build APIs and systems with Java and Spring Boot. Here you can see academic, volunteer, and personal projects, my role in each one, and how they were built.",
      opportunity: "Open to back-end Java opportunities",
      projects: "Projects",
      projectsIntro: "My role, the tools used, and the context behind each project.",
      role: "My role:",
      technologies: "Technologies:",
      details: "Project details",
      site: "Live site",
      code: "Source code",
      repositories: "All repositories",
      work: "What I do",
      toolGroups: { backend: "Back end", data: "Data", tools: "Tools" },
      capabilities: [
        { title: "APIs and back end", detail: "Java, Spring Boot, authentication, and REST APIs." },
        { title: "Data and business rules", detail: "Relational modeling and clear business workflows." },
        { title: "Team delivery", detail: "Git, task coordination, and deployment support." },
      ],
      about: "About me",
      aboutEducation: "I studied Information Technology at CEFET/RJ. I presented projects at SEPEX in 2023 and 2024, including a hospital inventory system built with Java and MySQL.",
      aboutVolunteer: "At Comunidade Juninhos, I volunteer as a project lead: I organize squad tasks and support deployments. Vagas Bot is one of the projects I maintain for the community.",
      aboutFinance: "I also work as a financial consultant for the city of Nilópolis, analyzing fiscal data and processes.",
      remote: "Mesquita, Rio de Janeiro · open to remote work",
      tools: "Tools I use",
      contact: "Contact",
      contactIntro: "I’m open to back-end Java opportunities. Reach me by email or LinkedIn.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      resume: "Download résumé",
      sendMessage: "Send a message",
      name: "Name",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@company.com",
      subjectPlaceholder: "Opportunity, project, or question",
      messagePlaceholder: "Write your message.",
      sending: "Sending…",
      sent: "Message sent. Thanks for reaching out!",
      fillFields: "Please fill in all fields",
      sendFailed: "The website could not send your message. Your email app is ready with the message.",
      top: "Back to top",
      notFound: "Project not found",
    },
    project: {
      back: "Back to projects",
      openSite: "Open live site",
      code: "Source code",
      talk: "Get in touch",
      role: "My role",
      stack: "Tools",
      nextCase: "On this project",
      talkAboutProject: "Ask me about this project",
      problem: "The problem",
      solution: "The solution",
      howItWorks: "How it works",
      architecture: "How it was built",
      screens: "Screenshots",
      clickScreens: "Select a screenshot to enlarge it. Use the arrow keys to browse.",
      learnings: "What I learned",
      openPoints: "What’s left",
      openPointsIntro: "Parts still in progress or using simulated data.",
      tryDemo: "Try the demo",
      demo: "Demo",
      password: "Password (all accounts)",
      amplify: "Enlarge image",
      enlarged: "Enlarge",
      accountCopied: "Account copied",
      copyAccount: "Copy account email",
      passwordCopied: "Password copied",
      copyPassword: "Copy account password",
      projectNotFound: "This project isn’t in the portfolio. The address may be incorrect.",
      backToPortfolio: "Back to portfolio",
      pageNotFound: "This page is no longer available.",
      pageNotFoundDetail: "This address does not exist or has moved. The projects are still here.",
      home: "Back to home",
      wantToTalk: "Want to know more about this project?",
      canExplain: "I can walk you through the technical choices, challenges, and what I learned while building it.",
      otherProjects: "Other projects",
      repository: "Repository",
      liveSite: "Live site",
      lightbox: { fit: "Fit to screen", actual: "View at actual size", close: "Close image", previous: "Previous image", next: "Next image", touch: "Tap the image to", click: "Click the image to" },
    },
  },
} as const;

type Messages = typeof messages.pt;

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  messages: Messages | typeof messages.en;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "pt";
    return window.localStorage.getItem("language") === "en" ? "en" : "pt";
  });

  useEffect(() => {
    window.localStorage.setItem("language", language);
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
    document.title = language === "en"
      ? "Tayronne Silva — Back-end Developer"
      : "Tayronne Silva — Desenvolvedor Backend Java & Spring Boot";
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      language === "en"
        ? "Back-end projects built with Java and Spring Boot, including APIs, business rules, and data integrations."
        : "Portfólio de Tayronne Silva, desenvolvedor backend. Sistemas em Java e Spring Boot, modelagem de dados e APIs que aguentam produção."
    );
    document.querySelector('meta[property="og:title"]')?.setAttribute(
      "content",
      language === "en" ? "Tayronne Silva — Back-end Developer" : "Tayronne Silva — Desenvolvedor Backend Java & Spring Boot"
    );
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", language === "en" ? "en_US" : "pt_BR");
  }, [language]);

  const toggleLanguage = () => setLanguage(current => current === "pt" ? "en" : "pt");

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, messages: messages[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
