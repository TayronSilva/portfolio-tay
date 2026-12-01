import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Box,
  Boxes,
  Braces,
  Coffee,
  Code2,
  Database,
  Download,
  Github,
  Globe,
  Linkedin,
  Leaf,
  Mail,
  MapPin,
  GitBranch,
  Hexagon,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { projects } from "@/data/projects";
import { projectTranslations } from "@/data/projectTranslations";
import { useLanguage } from "@/contexts/LanguageContext";

const capabilityIcons = [Code2, Database, Wrench];
const englishToolNames: Record<string, string> = {
  "APIs REST": "REST APIs",
  "Modelagem relacional": "Relational modeling",
};

const stackGroups: { key: "backend" | "data" | "tools"; items: [string, LucideIcon][] }[] = [
  { key: "backend", items: [["Java 17/21", Coffee], ["Spring Boot 3", Leaf], ["Spring Security", ShieldCheck], ["JPA / Hibernate", Database], ["APIs REST", Globe]] },
  { key: "data", items: [["PostgreSQL", Database], ["MySQL", Database], ["Prisma ORM", Boxes], ["Modelagem relacional", GitBranch]] },
  { key: "tools", items: [["Git & GitHub", Github], ["Docker", Box], ["Kubernetes", Boxes], ["NestJS", Hexagon], ["React", Atom], ["TypeScript", Braces]] },
];

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      {description ? <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export default function Home() {
  const { language, messages } = useLanguage();
  const t = messages.home;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startedAt] = useState(() => Date.now());
  const [website, setWebsite] = useState("");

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
      toast.error(t.fillFields);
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
        throw new Error(data?.error || "Request failed");
      }

      toast.success(t.sent);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      const mailto = `mailto:ttayronne.dev@gmail.com?subject=${encodeURIComponent(
        `${t.contact}: ${formData.subject}`
      )}&body=${encodeURIComponent(
        `${t.name}: ${formData.name}\n${t.email}: ${formData.email}\n\n${formData.message}`
      )}`;
      window.location.href = mailto;
      toast.error(t.sendFailed);
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-brand focus:outline-none disabled:opacity-60";
  const labelClass = "mb-2 block text-sm text-muted-foreground";

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <section className="mx-auto w-full max-w-6xl px-5 pb-14 pt-32 md:px-8 md:pb-16 md:pt-40">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand">{t.location}</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
              {t.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {t.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects">
                <Button className="h-11 rounded-lg px-5 font-medium">
                  {t.projects} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <a href="/curriculo.pdf" download>
                <Button variant="outline" className="h-11 rounded-lg px-5 font-medium">
                  <Download className="mr-2 h-4 w-4" /> {t.resume}
                </Button>
              </a>
              <span className="basis-full text-sm text-muted-foreground sm:basis-auto sm:pl-2">
                {t.opportunity}
              </span>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 border-y border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-16">
            <SectionHeading
              title={t.projects}
              description={t.projectsIntro}
            />

            <div className="mt-8 border-t border-border">
              {projects.map(project => {
                const copy = language === "en" ? projectTranslations[project.slug] : undefined;
                return (
                <article
                  key={project.slug}
                  className="grid gap-4 border-b border-border py-7 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8"
                >
                  <div>
                    <h3 className="mt-1 text-2xl font-medium tracking-tight md:text-3xl">
                      <Link href={`/projetos/${project.slug}`} className="hover:text-brand">
                        {project.name}
                      </Link>
                    </h3>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                      <span className="font-medium">{copy?.tagline ?? project.tagline}</span>
                    </div>
                    <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                      {copy?.description ?? project.description}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{t.role}</span> {copy?.role ?? project.role}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{t.technologies}</span> {(copy?.stack ?? project.stack).join(" · ")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-start gap-2 md:pt-1">
                    <Link
                      href={`/projetos/${project.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:border-brand hover:text-brand"
                    >
                      {t.details} <ArrowRight className="h-4 w-4" />
                    </Link>
                    {project.site ? (
                      <a
                        href={project.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:border-brand hover:text-brand"
                      >
                        <Globe className="h-4 w-4" /> {t.site}
                      </a>
                    ) : null}
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:border-brand hover:text-brand"
                      >
                        <Github className="h-4 w-4" /> {t.code}
                      </a>
                    ) : null}
                  </div>
                </article>
                );
              })}
            </div>

            <a
              href="https://github.com/TayronSilva"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
            >
              <Github className="h-4 w-4" /> {t.repositories} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <SectionHeading title={t.work} />
          <div className="mt-7 grid gap-7 border-t border-border pt-6 md:grid-cols-3 md:gap-10">
            {t.capabilities.map((item, index) => {
              const Icon = capabilityIcons[index];
              return (
              <div key={item.title}>
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-brand" />
                  <h3 className="font-medium">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </div>
              );
            })}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-y border-border bg-card">
          <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 py-14 md:grid-cols-[13rem_1fr] md:px-8 md:py-16">
            <SectionHeading title={t.about} />
            <div className="max-w-3xl space-y-3 leading-relaxed text-muted-foreground">
              <p>{t.aboutEducation}</p>
              <p>{t.aboutVolunteer}</p>
              <p>{t.aboutFinance}</p>
              <p className="flex items-center gap-2 pt-1 text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-brand" /> {t.remote}
              </p>
            </div>
          </div>
        </section>

        <section id="stack" className="scroll-mt-24 mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <SectionHeading title={t.tools} />
          <div className="mt-7 divide-y divide-border border-y border-border">
            {stackGroups.map(group => (
              <div key={group.key} className="grid gap-3 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <h3 className="font-medium">{t.toolGroups[group.key]}</h3>
                <ul className="flex flex-wrap gap-x-5 gap-y-3">
                  {group.items.map(([name, Icon]) => (
                    <li key={name} className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                      {language === "en" ? (englishToolNames[name] ?? name) : name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-border bg-card">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-16">
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <SectionHeading title={t.contact} description={t.contactIntro} />
                <div className="mt-7 space-y-2">
                  <a href="mailto:ttayronne.dev@gmail.com" className="flex items-center gap-3 text-sm hover:text-brand">
                    <Mail className="h-4 w-4 text-brand" /> {t.email}: ttayronne.dev@gmail.com
                  </a>
                  <a href="https://www.linkedin.com/in/tayronne-silva/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm hover:text-brand">
                    <Linkedin className="h-4 w-4 text-brand" /> {t.linkedin}
                  </a>
                  <a href="https://github.com/TayronSilva" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm hover:text-brand">
                    <Github className="h-4 w-4 text-brand" /> {t.github}
                  </a>
                  <a href="/curriculo.pdf" download className="flex items-center gap-3 pt-2 text-sm font-medium text-brand hover:underline">
                    <Download className="h-4 w-4" /> {t.resume}
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-border p-5 md:p-6">
                <h3 className="text-lg font-medium">{t.sendMessage}</h3>
                <form onSubmit={handleSubmitForm} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>{t.name}</label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder={t.namePlaceholder} className={inputClass} disabled={isSubmitting} />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>{t.email}</label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} placeholder={t.emailPlaceholder} className={inputClass} disabled={isSubmitting} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className={labelClass}>{t.subject}</label>
                    <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleInputChange} placeholder={t.subjectPlaceholder} className={inputClass} disabled={isSubmitting} />
                  </div>
                  <div>
                    <label htmlFor="message" className={labelClass}>{t.message}</label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} placeholder={t.messagePlaceholder} rows={4} className={`${inputClass} resize-y`} disabled={isSubmitting} />
                  </div>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
                  </div>
                  <Button type="submit" className="h-11 w-full rounded-lg font-medium" disabled={isSubmitting}>
                    {isSubmitting ? t.sending : t.sendMessage}
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
            <span>© 2026 Tayronne Silva</span>
            <a href="#top" className="hover:text-foreground">{t.top}</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
