import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export default function ProjectCase() {
  const params = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto w-full max-w-6xl px-5 py-32 md:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl md:text-4xl">
            Case não encontrado
          </h1>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            Esse projeto não está no meu portfólio. Talvez o link esteja errado.
          </p>
          <Link href="/" className="mt-8 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao portfólio
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <section className="relative overflow-hidden pt-36 pb-14 md:pt-48 md:pb-20">
          <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-brand"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar aos projetos
            </Link>

            <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {project.index} · case
                </p>
                <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">
                  {project.name}
                </h1>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-brand">
                  {project.tagline}
                  {project.status ? (
                    <span className="ml-2 text-muted-foreground/70">
                      · {project.status}
                    </span>
                  ) : null}
                </p>
                <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 md:justify-end">
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="outline"
                      className="h-11 rounded-full border-border px-6 font-mono text-[11px] uppercase tracking-[0.16em] hover:border-brand hover:text-brand"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Código
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                ) : null}
                <Link href="/#contact">
                  <Button className="h-11 rounded-full bg-primary px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground hover:opacity-90">
                    Conversar
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="grid gap-10 md:grid-cols-[4rem_1fr] md:gap-8">
              <span className="font-mono text-xs text-muted-foreground">01</span>
              <div>
                <h2 className="text-2xl md:text-3xl">Stack</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {[
          { index: "02", title: "O problema", body: project.case.problem },
          { index: "03", title: "A solução", body: project.case.solution },
          { index: "04", title: "Arquitetura", body: project.case.architecture },
        ].map((block) => (
          <section key={block.index} className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="grid gap-10 md:grid-cols-[4rem_1fr] md:gap-8">
              <span className="font-mono text-xs text-muted-foreground">{block.index}</span>
              <div>
                <h2 className="text-2xl md:text-3xl">{block.title}</h2>
                <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
                  {block.body}
                </p>
              </div>
            </div>
          </section>
        ))}

        <section className="border-y border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="grid gap-10 md:grid-cols-[4rem_1fr] md:gap-8">
              <span className="font-mono text-xs text-muted-foreground">05</span>
              <div>
                <h2 className="text-2xl md:text-3xl">Aprendizados</h2>
                <ul className="mt-5 max-w-3xl space-y-3">
                  {project.case.learnings.map((item, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {project.case.links.length > 0 ? (
          <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="grid gap-10 md:grid-cols-[4rem_1fr] md:gap-8">
              <span className="font-mono text-xs text-muted-foreground">06</span>
              <div>
                <h2 className="text-2xl md:text-3xl">Links</h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.case.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl md:text-3xl">
                  Gostou do que viu?
                </h2>
                <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                  Posso aprofundar em qualquer ponto — arquitetura, trade-offs ou próximos passos.
                </p>
              </div>
              <Link href="/#contact">
                <Button className="h-11 rounded-full bg-primary px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground hover:opacity-90">
                  Conversar
                  <ArrowUpRight className="ml-2 h-4 w-4" />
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
    </div>
  );
}