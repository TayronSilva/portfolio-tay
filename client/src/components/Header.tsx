import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Sobre", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projetos", href: "#projects" },
  { label: "Contato", href: "#contact" },
];

/**
 * Na home, âncora rola a própria página. Em qualquer outra rota (cases),
 * o link precisa voltar para a home e só então cair na seção.
 */
function SectionLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const [location] = useLocation();

  if (location === "/") {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={`/${href}`} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const isHome = location === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div
          className={cn(
            "mt-3 flex items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-300 md:px-5",
            scrolled || isOpen
              ? "border-border bg-background/85 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          )}
        >
          {isHome ? (
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-[12px] font-semibold text-primary-foreground">
                TS
              </span>
              <span className="hidden font-display text-sm font-medium sm:block">
                Tayronne Silva
              </span>
            </a>
          ) : (
            <Link href="/" className="flex items-center gap-2.5" aria-label="Tayronne Silva — início">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-[12px] font-semibold text-primary-foreground">
                TS
              </span>
              <span className="hidden font-display text-sm font-medium sm:block">
                Tayronne Silva
              </span>
            </Link>
          )}

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <SectionLink
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </SectionLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
              className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <SectionLink
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90 sm:flex"
            >
              Conversar
              <ArrowUpRight className="h-3.5 w-3.5" />
            </SectionLink>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-label="Abrir menu"
              aria-expanded={isOpen}
              className="grid h-9 w-9 place-items-center rounded-full text-foreground transition-colors hover:bg-secondary md:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav className="mt-2 overflow-hidden rounded-2xl border border-border bg-card p-2 md:hidden">
            {navItems.map((item) => (
              <SectionLink
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {item.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </SectionLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
