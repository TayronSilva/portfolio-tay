import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Wrench,
} from "lucide-react";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { projects } from "@/data/projects";

/**
 * Portfólio — o trabalho vem primeiro.
 * Seções: hero, marquee de stack, projetos, stack, sobre/trajetória, contato.
 */

const marqueeItems = [
  "Java 17/21",
  "Spring Boot 3",
  "Spring Security",
  "JPA / Hibernate",
  "PostgreSQL",
  "MySQL",
  "APIs REST",
  "Docker",
  "Kubernetes",
  "NestJS",
  "React",
  "TypeScript",
  "Prisma ORM",
  "Git",
];


const stackGroups = [
  {
    icon: Code2,
    title: "Backend",
    items: ["Java 17/21", "Spring Boot 3", "Spring Security", "JPA / Hibernate", "APIs REST"],
  },
  {
    icon: Database,
    title: "Dados",
    items: ["PostgreSQL", "MySQL", "Prisma ORM", "Modelagem relacional"],
  },
  {
    icon: Wrench,
    title: "Ferramentas",
    items: ["Git & GitHub", "Docker", "Kubernetes", "React", "TypeScript"],
  },
];

const trajectory = [
  {
    period: "2026 — atual",
    role: "Líder de Projetos",
    place: "Comunidade Juninhos · Remoto",
    detail:
      "Organização técnica de squads, versionamento com GitHub, apoio em deploy e arquitetura de aplicações.",
  },
  {
    period: "2025 — atual",
    role: "Consultor Financeiro",
    place: "Cargo comissionado · Nilópolis, RJ",
    detail: "Análise de dados fiscais e gestão de processos financeiros.",
  },
  {
    period: "Formação",
    role: "Técnico em Informática",
    place: "CEFET/RJ",
    detail:
      "SEPEX por dois anos consecutivos, com sistema de almoxarifado hospitalar em Java/Swing.",
  },
];

const facts = [
  { label: "Base", value: "Mesquita, RJ · remoto" },
  { label: "Foco", value: "Java 17/21 · Spring Boot 3" },
  { label: "Formação", value: "CEFET/RJ · Informática" },
];

function SectionHeading({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-[4rem_1fr] md:gap-8">
      <span className="font-mono text-xs text-muted-foreground">{index}</span>
      <div>
        <h2 className="text-3xl md:text-4xl">{title}</h2>
        {description ? (
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
    </div>
  );
}

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Anti-spam: timestamp de montagem do formulário e campo honeypot.
  const [startedAt] = useState(() => Date.now());
  const [website, setWebsite] = useState("");

  // Vindo de um case (/projetos/x) para /#contato, o wouter troca a rota sem
  // rolar até a âncora — resolve aqui, depois que a página montou.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Preencha todos os campos");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website, startedAt }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "Falha ao enviar");
      }

      toast.success("Mensagem enviada. Obrigado pelo contato!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      // Se a API não estiver com SMTP configurado, o e-mail do visitante não pode
      // virar beco sem saída: abre o cliente de e-mail com tudo preenchido.
      const mailto = `mailto:ttayronne.dev@gmail.com?subject=${encodeURIComponent(
        `Contato pelo portfólio: ${formData.subject}`
      )}&body=${encodeURIComponent(
        `Nome: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;
      window.location.href = mailto;
      toast.error("O envio pelo site falhou. Abri seu e-mail com a mensagem pronta.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-brand focus:outline-none disabled:opacity-60";
  const labelClass =
    "mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground";

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-36 pb-14 md:pt-48 md:pb-20">
          <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="brand-halo pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 opacity-30 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-brand">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              Disponível para novos projetos
            </div>

            <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.6rem,8vw,5.75rem)] leading-[0.94] font-medium tracking-[-0.045em] text-balance">
              Sistemas que aguentam{" "}
              <span className="text-brand">produção</span>.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Desenvolvedor backend. Do domínio ao deploy: modelo dados, desenho APIs e coloco
              aplicações em <span className="text-foreground">Java e Spring Boot</span> de pé — com
              consistência e previsibilidade.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#projects">
                <Button className="h-12 w-full rounded-full px-7 font-mono text-[11px] uppercase tracking-[0.16em] sm:w-auto">
                  Ver projetos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <a href="/curriculo.pdf" download>
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-full border-border px-7 font-mono text-[11px] uppercase tracking-[0.16em] hover:border-brand hover:text-brand sm:w-auto"
                >
                  Baixar currículo
                  <Download className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>

            <dl className="mt-16 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
              {facts.map(fact => (
                <div key={fact.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-sm text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>


        {/* Marquee de tecnologias */}
        <div className="marquee-mask overflow-hidden border-y border-border py-4">
          <div className="marquee-track gap-10 pr-10">
            {[0, 1].map(copy => (
              <div key={copy} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={copy === 1}>
                {marqueeItems.map(item => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex shrink-0 items-center gap-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    {item}
                    <span className="h-1 w-1 rounded-full bg-brand/60" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>


        {/* Sobre + trajetória */}
        <section id="about" className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <SectionHeading index="01" title="Sobre" />
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  Comecei cedo: meu pai mexia com computadores e, pra mim, aquilo era quase mágica.
                  A curiosidade virou hábito, e em meados de 2012 o{" "}
                  <span className="text-foreground">Lucky Patcher</span> fez eu me sentir o maior
                  hacker do mundo mexendo em jogos. Foi a porta de entrada pra tudo que veio depois.
                </p>
                <p>
                  Em 2019/2020 entrei no curso de Informática no{" "}
                  <span className="text-foreground">CEFET/RJ, campus Nova Iguaçu</span>. Lá dei meus
                  primeiros passos aprendendo a programar com{" "}
                  <span className="text-foreground">C</span> e desenvolvendo interfaces com HTML, CSS e
                  JavaScript. Logo me aprofundei no ecossistema back-end, estudando por conta
                  própria e expandindo minhas habilidades continuamente — foi aí que me apaixonei.
                  Em 2023 apresentei na SEPEX um sistema de almoxarifado em{" "}
                  <span className="text-foreground">Java e MySQL</span>: emissão de nota fiscal,
                  cadastro de produtos, entrada e saída de estoque e consulta. Em 2024 veio o{" "}
                  <span className="text-foreground">Bode Code</span>, projeto que conectava
                  investidores e empreendedores no ambiente escolar, também em formato de CRUD com
                  equipes ou trabalho solo.
                </p>
                <p>
                  Terminei a formação técnica há cerca de três anos, tenho 20 anos e hoje trabalho
                  como consultor financeiro na prefeitura municipal, além de atuar como freelancer
                  em sites e outros projetos. Também sou Project Lead na Comunidade Juninhos,
                  organizando squads e ajudando outras pessoas a colocar projeto no ar. Gosto de
                  sistema previsível: contrato de API claro, erro que diz o que aconteceu e deploy
                  que não vira evento. Fora do Java, trabalho com{" "}
                  <span className="text-foreground">NestJS, React e TypeScript</span> quando o
                  projeto pede full-stack.
                </p>
              </div>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Trajetória
              </span>
              <ol className="mt-6 space-y-0">
                {trajectory.map((entry, i) => (
                  <li
                    key={entry.role}
                    className={`border-l border-border pl-6 ${i === trajectory.length - 1 ? "pb-0" : "pb-8"}`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
                      {entry.period}
                    </span>
                    <h4 className="mt-2 font-display text-base">{entry.role}</h4>
                    <p className="mt-0.5 text-sm text-muted-foreground">{entry.place}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {entry.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>


        {/* Stack */}
        <section id="stack" className="border-y border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <SectionHeading
              index="02"
              title="Stack do dia a dia"
              description="O que eu abro todos os dias — sem inventário de siglas."
            />

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {stackGroups.map(group => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-border bg-background p-6"
                >
                  <div className="flex items-center gap-2.5">
                    <group.icon className="h-4 w-4 text-brand" />
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map(item => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="h-1 w-1 rounded-full bg-border" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Também atuo com liderança técnica, arquitetura de sistemas, implantação e análise de
              dados fiscais — bagagem que veio da gestão pública e hoje entra na leitura de regra de
              negócio.
            </p>
          </div>
        </section>


        {/* Projetos */}
        <section id="projects" className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            index="03"
            title="Projetos selecionados"
            description="Sistemas reais, com regras de negócio que não cabem em tutorial."
          />

          <div className="mt-12 border-t border-border">
            {projects.map(project => (
              <article
                key={project.name}
                className="group grid gap-5 border-b border-border py-10 md:grid-cols-[4rem_1fr_auto] md:gap-8"
              >
                <span className="font-mono text-xs text-muted-foreground">{project.index}</span>

                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="font-display text-2xl transition-colors group-hover:text-brand md:text-3xl">
                      <Link href={`/projetos/${project.slug}`}>{project.name}</Link>
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
                      {project.tagline}
                    </span>
                    {project.status ? (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-brand/35 bg-brand/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-brand">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                        {project.status}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map(tech => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start">
                  <Link
                    href={`/projetos/${project.slug}`}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-brand/40 bg-brand/10 px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-brand transition-colors hover:bg-brand hover:text-primary-foreground"
                  >
                    Ver case
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {project.site ? (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Site
                    </a>
                  ) : null}
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Código
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <a
            href="https://github.com/TayronSilva"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-brand"
          >
            Ver todos os repositórios no GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </section>


        {/* Contato */}
        <section id="contact" className="border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="grid gap-12 md:grid-cols-[1fr_1.05fr] md:gap-16">
              <div>
                <SectionHeading index="04" title="Vamos construir algo que aguente." />
                <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                  Aberto a posições backend Java ou full-stack. Se você tem um sistema para tirar do
                  papel — ou um que já está no ar e precisa de dono — me conta.
                </p>

                <a
                  href="/curriculo.pdf"
                  download
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-brand transition-opacity hover:opacity-80"
                >
                  Baixar currículo em PDF
                  <Download className="h-3.5 w-3.5" />
                </a>

                <div className="mt-10 space-y-3">
                  <a
                    href="mailto:ttayronne.dev@gmail.com"
                    className="group flex items-center justify-between rounded-2xl border border-border px-5 py-4 transition-colors hover:border-brand"
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <Mail className="h-4 w-4 text-brand" />
                      ttayronne.dev@gmail.com
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/tayronne-silva/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border px-5 py-4 transition-colors hover:border-brand"
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <Linkedin className="h-4 w-4 text-brand" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand" />
                  </a>
                  <a
                    href="https://github.com/TayronSilva"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border px-5 py-4 transition-colors hover:border-brand"
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <Github className="h-4 w-4 text-brand" />
                      GitHub
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-brand" />
                  </a>
                  <div className="flex items-center gap-3 px-5 py-4 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-brand" />
                    Mesquita, Rio de Janeiro · trabalho remoto
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
                <h3 className="font-display text-xl">Enviar mensagem</h3>
                <p className="mt-1 text-sm text-muted-foreground">Respondo em até 24 horas.</p>

                <form onSubmit={handleSubmitForm} className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Nome
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Seu nome"
                        className={inputClass}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="voce@empresa.com"
                        className={inputClass}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClass}>
                      Assunto
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Oportunidade, projeto, dúvida…"
                      className={inputClass}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Conte o contexto e o que você precisa."
                      rows={5}
                      className={`${inputClass} resize-none`}
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Honeypot anti-bot: invisível para humanos */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      value={website}
                      onChange={e => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="h-12 w-full rounded-full font-mono text-[11px] uppercase tracking-[0.16em]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Enviando…" : "Enviar mensagem"}
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
            <span>© 2026 Tayronne Silva</span>
            <a
              href="/curriculo.pdf"
              download
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Download className="h-3 w-3 text-brand" />
              Currículo em PDF
            </a>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Disponível para projetos
            </span>
            <a href="#top" className="transition-colors hover:text-foreground">
              Voltar ao topo ↑
            </a>
          </div>
        </footer>

      </main>
    </div>
  );
}
