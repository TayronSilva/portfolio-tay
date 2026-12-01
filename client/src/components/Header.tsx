import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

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
  const { language, toggleLanguage, messages } = useLanguage();
  const [location] = useLocation();
  const isHome = location === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navItems = [
    { label: messages.nav.projects, href: "#projects" },
    { label: messages.nav.work, href: "#work" },
    { label: messages.nav.about, href: "#about" },
    { label: messages.nav.tools, href: "#stack" },
    { label: messages.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-colors", scrolled || isOpen ? "border-border bg-background/95 backdrop-blur" : "border-transparent bg-transparent")}>
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div
          className={cn(
            "flex min-h-16 items-center justify-between gap-3 transition-colors",
          )}
        >
          {isHome ? (
            <a
              href="#top"
              className="flex items-center gap-2.5"
              aria-label={language === "en" ? "Tayronne Silva — home" : "Tayronne Silva — início"}
            >
              <img src="/images/tayronne-avatar.webp" alt="" className="h-8 w-8 rounded-full border border-border object-cover" />
              <span className="hidden text-sm font-semibold sm:block">
                Tayronne Silva
              </span>
            </a>
          ) : (
            <Link href="/" className="flex items-center gap-2.5" aria-label={language === "en" ? "Tayronne Silva — home" : "Tayronne Silva — início"}>
              <img src="/images/tayronne-avatar.webp" alt="" className="h-8 w-8 rounded-full border border-border object-cover" />
              <span className="hidden text-sm font-semibold sm:block">
                Tayronne Silva
              </span>
            </Link>
          )}

          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <SectionLink
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </SectionLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? messages.theme.light : messages.theme.dark}
              className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={messages.language.switch}
              title={messages.language.switch}
              className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <img
                src={language === "pt" ? "/flags/us.svg" : "/flags/br.svg"}
                alt=""
                className="h-4 w-6 rounded-sm object-cover"
              />
              <span>{messages.language.code}</span>
            </button>

            <SectionLink
              href="#contact"
              className="hidden items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:flex"
            >
              {messages.nav.talk}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </SectionLink>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? messages.menu.close : messages.menu.open}
              aria-expanded={isOpen}
              className="grid h-9 w-9 place-items-center rounded-md text-foreground transition-colors hover:bg-secondary lg:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav className="border-t border-border bg-background px-2 py-2 lg:hidden">
            {navItems.map((item) => (
              <SectionLink
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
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
