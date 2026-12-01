import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const [, setLocation] = useLocation();
  const { messages } = useLanguage();

  return (
    <main className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 md:px-8">
      <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand">
          404
        </span>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,7vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">
          {messages.project.pageNotFound}
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
          {messages.project.pageNotFoundDetail}
        </p>

        <Button
          onClick={() => setLocation("/")}
          className="mt-10 h-12 rounded-full px-7 font-mono text-[11px] uppercase tracking-[0.16em]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {messages.project.home}
        </Button>
      </div>
    </main>
  );
}
