import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, Copy, Github, Globe, ZoomIn } from "lucide-react";
import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import ImageLightbox from "@/components/ImageLightbox";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/data/projects";

const sectionTitle = "text-xl md:text-2xl";

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-10 first:border-t-0 first:pt-0 md:py-12">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] text-brand">{index}</span>
        <h2 className={sectionTitle}>{title}</h2>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function useScrollToTop(slug: string | undefined) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
}

function ProjectHeader({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden border-b border-border pb-10 pt-32 md:pb-12 md:pt-40">
      <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar aos projetos
        </Link>

        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
          <span className="text-muted-foreground">{project.index}</span>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span>{project.tagline}</span>
          {project.status ? (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-brand/35 bg-brand/10 px-2 py-0.5 text-[10px] tracking-[0.12em]">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {project.status}
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 font-display text-[clamp(2.4rem,7vw,4.5rem)] leading-[0.98] tracking-[-0.03em]">
          {project.name}
        </h1>

        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
          {project.description}
        </p>

        <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          {project.site ? (
            <a href={project.site} target="_blank" rel="noopener noreferrer">
              <Button className="h-11 w-full rounded-full px-6 font-mono text-[11px] uppercase tracking-[0.16em] sm:w-auto">
                <Globe className="mr-2 h-4 w-4" />
                Abrir o site
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          ) : null}
          {project.href ? (
            <a href={project.href} target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                className="h-11 w-full rounded-full border-border px-6 font-mono text-[11px] uppercase tracking-[0.16em] hover:border-brand hover:text-brand sm:w-auto"
              >
                <Github className="mr-2 h-4 w-4" />
                Código
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          ) : null}
          <Link href="/#contact">
            <Button
              variant="outline"
              className="h-11 w-full rounded-full border-border px-6 font-mono text-[11px] uppercase tracking-[0.16em] hover:border-brand hover:text-brand sm:w-auto"
            >
              Conversar
            </Button>
          </Link>
        </div>

        <dl className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Papel
            </dt>
            <dd className="mt-1.5 text-sm">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Período
            </dt>
            <dd className="mt-1.5 text-sm">{project.period}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Stack
            </dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function useCopy(value: string) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard bloqueado: o valor continua selecionável na tela.
    }
  };

  return { copied, copy };
}

function CopyMark({ copied }: { copied: boolean }) {
  return copied ? (
    <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
  ) : (
    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
  );
}

function DemoAccount({ label, value }: { label: string; value: string }) {
  const { copied, copy } = useCopy(value);

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copiado` : `Copiar e-mail da conta ${label}`}
      className="group flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5 text-left transition-colors hover:border-brand/50 hover:bg-background"
    >
      <span className="min-w-0">
        <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </span>
        <span className="mt-1 block break-all font-mono text-[11.5px] leading-snug text-foreground">
          {value}
        </span>
      </span>
      <span className="shrink-0 text-muted-foreground transition-colors group-hover:text-brand">
        <CopyMark copied={copied} />
      </span>
    </button>
  );
}

function DemoPassword({ value }: { value: string }) {
  const { copied, copy } = useCopy(value);

  return (
    <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-brand/35 bg-background/70 px-3.5 py-2.5">
      <div className="min-w-0">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-brand">
          Senha (todas as contas)
        </p>
        <p className="mt-1 break-all font-mono text-[11.5px] leading-snug text-foreground">{value}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Senha copiada" : "Copiar senha das contas"}
        className="shrink-0 text-brand/70 transition-colors hover:text-brand"
      >
        <CopyMark copied={copied} />
      </button>
    </div>
  );
}

function Shot({
  src,
  alt,
  caption,
  onOpen,
}: {
  src: string;
  alt: string;
  caption: string;
  onOpen: () => void;
}) {
  return (
    <figure className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-brand/45">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ampliar imagem: ${caption}`}
        className="relative block w-full cursor-zoom-in"
      >
        <img src={src} alt={alt} loading="lazy" className="block w-full" />
        <span className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-border bg-background/85 px-1.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground transition-colors group-hover:border-brand/50 group-hover:text-brand md:opacity-0 md:transition-opacity md:group-hover:opacity-100">
          <ZoomIn className="h-3 w-3" />
          Ampliar
        </span>
      </button>
      <figcaption className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function ProjectCase() {
  const params = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === params.slug);
  useScrollToTop(params.slug);
  const [openImage, setOpenImage] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto w-full max-w-6xl px-5 py-32 md:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">404</p>
          <h1 className="mt-4 font-display text-3xl md:text-4xl">Case não encontrado</h1>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            Esse projeto não está no meu portfólio. Talvez o link esteja errado.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao portfólio
          </Link>
        </main>
      </div>
    );
  }

  const { case: study } = project;
  const images = study.images ?? [];
  const [cover, ...gallery] = images;

  const sections = [
    { id: "problema", label: "O problema", index: "01" },
    { id: "solucao", label: "A solução", index: "02" },
    ...(study.flow ? [{ id: "como-funciona", label: "Como funciona", index: "03" }] : []),
    { id: "arquitetura", label: "Arquitetura", index: study.flow ? "04" : "03" },
    ...(cover ? [{ id: "telas", label: "Telas", index: study.flow ? "05" : "04" }] : []),
    {
      id: "aprendizados",
      label: "Aprendizados",
      index: study.flow ? (cover ? "06" : "05") : cover ? "05" : "04",
    },
    ...(study.openPoints
      ? [{ id: "aberto", label: "O que ficou aberto", index: study.flow ? (cover ? "07" : "06") : cover ? "06" : "05" }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <ProjectHeader project={project} />

        {cover ? (
          <section className="mx-auto w-full max-w-6xl px-5 pt-10 md:px-8 md:pt-12">
            <Shot
              src={cover.src}
              alt={cover.alt}
              caption={cover.caption}
              onOpen={() => setOpenImage(0)}
            />
          </section>
        ) : null}

        {study.demo ? (
          <section className="mx-auto w-full max-w-6xl px-5 pt-8 md:px-8">
            <div className="rounded-2xl border border-brand/30 bg-brand/[0.06] p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">
                  Ver funcionando
                </h2>
                <span className="rounded-md border border-brand/30 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-brand">
                  demo
                </span>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {study.demo.note}
              </p>
              {study.demo.password ? <DemoPassword value={study.demo.password} /> : null}
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {study.demo.accounts.map((account) => (
                  <DemoAccount key={account.value} label={account.label} value={account.value} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
            <aside className="hidden lg:block">
              <nav className="sticky top-28" aria-label="Neste case">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Neste case
                </p>
                <ul className="mt-4 space-y-2.5">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span className="font-mono text-[10px] text-brand/70 group-hover:text-brand">
                          {section.index}
                        </span>
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-border pt-5">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-brand transition-opacity hover:opacity-80"
                  >
                    Falar sobre esse projeto
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </nav>
            </aside>

            <article className="min-w-0">
              <Section id="problema" index="01" title="O problema">
                <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
                  {study.problem}
                </p>
              </Section>

              <Section id="solucao" index="02" title="A solução">
                <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
                  {study.solution}
                </p>
              </Section>

              {study.flow ? (
                <Section id="como-funciona" index="03" title="Como funciona">
                  <ol className="max-w-2xl space-y-0">
                    {study.flow.map((step, i) => (
                      <li
                        key={step.title}
                        className="border-l border-border pb-6 pl-5 last:pb-0"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-1 text-base font-medium">{step.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {step.body}
                        </p>
                      </li>
                    ))}
                  </ol>
                </Section>
              ) : null}

              <Section id="arquitetura" index={study.flow ? "04" : "03"} title="Arquitetura">
                <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
                  {study.architecture}
                </p>
              </Section>

              {cover ? (
                <Section id="telas" index={study.flow ? "05" : "04"} title="Telas">
                  <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    Clique em qualquer tela para abrir em tela cheia — dá para ver no tamanho real e
                    navegar com as setas do teclado.
                  </p>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {gallery.map((image, i) => (
                      <div key={image.src} className={i === 0 ? "sm:col-span-2" : undefined}>
                        <Shot
                          src={image.src}
                          alt={image.alt}
                          caption={image.caption}
                          onOpen={() => setOpenImage(i + 1)}
                        />
                      </div>
                    ))}
                  </div>
                </Section>
              ) : null}

              <Section
                id="aprendizados"
                index={study.flow ? (cover ? "06" : "05") : cover ? "05" : "04"}
                title="Aprendizados"
              >
                <ul className="max-w-2xl space-y-3">
                  {study.learnings.map((item, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              {study.openPoints ? (
                <Section
                  id="aberto"
                  index={study.flow ? (cover ? "07" : "06") : cover ? "06" : "05"}
                  title="O que ficou aberto"
                >
                  <p className="mb-4 text-sm text-muted-foreground">
                    Preferi listar o que ainda não está pronto em vez de vender o projeto como final.
                  </p>
                  <ul className="max-w-2xl space-y-2.5">
                    {study.openPoints.map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-border" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              ) : null}

              {study.links.length > 0 ? (
                <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-8">
                  {study.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          </div>
        </div>

        <section className="border-t border-border bg-card">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <h2 className="text-2xl md:text-3xl">Gostou do que viu?</h2>
              <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                Posso aprofundar em qualquer ponto — arquitetura, trade-offs ou próximos passos.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/#contact">
                <Button className="h-11 rounded-full bg-primary px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground hover:opacity-90">
                  Conversar
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/#projects">
                <Button
                  variant="outline"
                  className="h-11 rounded-full border-border px-6 font-mono text-[11px] uppercase tracking-[0.16em] hover:border-brand hover:text-brand"
                >
                  Outros projetos
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <span>© 2026 Tayronne Silva</span>
          <Link href="/" className="transition-colors hover:text-foreground">
            Voltar ao portfólio
          </Link>
        </div>
      </footer>

      {openImage !== null && images[openImage] ? (
        <ImageLightbox
          images={images}
          index={openImage}
          onChange={setOpenImage}
          onClose={() => setOpenImage(null)}
        />
      ) : null}
    </div>
  );
}
