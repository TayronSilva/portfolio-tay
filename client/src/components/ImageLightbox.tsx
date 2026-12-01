import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ProjectImage } from "@/data/projects";
import { useLanguage } from "@/contexts/LanguageContext";

interface ImageLightboxProps {
  images: ProjectImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const controlClass =
  "inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-brand hover:text-brand";

const arrowClass =
  "pointer-events-auto absolute top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/90 p-2.5 text-muted-foreground transition-colors hover:border-brand hover:text-brand";

/**
 * Visualizador das capturas de tela: abre em tela cheia, navega com as setas
 * (teclado inclusive) e alterna entre "caber na tela" e tamanho real.
 */
export default function ImageLightbox({ images, index, onChange, onClose }: ImageLightboxProps) {
  const { language, messages } = useLanguage();
  const t = messages.project.lightbox;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const image = images[index];
  const total = images.length;
  const hasSeveral = total > 1;

  const go = (step: number) => {
    setZoomed(false);
    onChange((index + step + total) % total);
  };

  useEffect(() => {
    setZoomed(false);
  }, [index]);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        go(1);
      } else if (event.key === "ArrowLeft") {
        go(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      className="fixed inset-0 z-[100] flex flex-col bg-background/97 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-3 border-b border-border px-3 py-2.5 md:px-6"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className={controlClass}
            onClick={() => setZoomed((value) => !value)}
            aria-pressed={zoomed}
            aria-label={zoomed ? t.fit : t.actual}
          >
            {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{zoomed ? t.fit : t.actual}</span>
          </button>
          <button ref={closeRef} type="button" className={controlClass} onClick={onClose} aria-label={t.close}>
            <X className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.close}</span>
          </button>
        </div>
      </div>

      <div className="relative flex-1 overflow-auto" onClick={onClose}>
        <div
          className={
            zoomed
              ? "flex min-h-full min-w-full items-start justify-start p-2 md:p-4"
              : "flex min-h-full items-center justify-center p-2 md:p-4"
          }
          onClick={(event) => event.stopPropagation()}
        >
          <img
            src={image.src}
            alt={image.alt}
            className={
              zoomed
                ? "block max-w-none cursor-zoom-out"
                : "block max-h-[calc(100vh-11rem)] max-w-full cursor-zoom-in object-contain"
            }
            onClick={() => setZoomed((value) => !value)}
          />
        </div>

        {hasSeveral ? (
          <>
            <button
              type="button"
              className={`${arrowClass} left-2 md:left-4`}
              onClick={(event) => {
                event.stopPropagation();
                go(-1);
              }}
              aria-label={t.previous}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`${arrowClass} right-2 md:right-4`}
              onClick={(event) => {
                event.stopPropagation();
                go(1);
              }}
              aria-label={t.next}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        ) : null}
      </div>

      <div
        className="border-t border-border px-4 py-3 md:px-6"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="mx-auto max-w-3xl text-center text-[13px] leading-relaxed text-muted-foreground">
          {image.caption}
        </p>
        <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/70">
          <span className="sm:hidden">
            {t.touch} {zoomed ? t.fit.toLocaleLowerCase(language === "en" ? "en" : "pt-BR") : t.actual.toLocaleLowerCase(language === "en" ? "en" : "pt-BR")}
          </span>
          <span className="hidden sm:inline">
            {t.click} {zoomed ? t.fit.toLocaleLowerCase(language === "en" ? "en" : "pt-BR") : t.actual.toLocaleLowerCase(language === "en" ? "en" : "pt-BR")} · ← → {language === "en" ? "browse" : "navegam"} · Esc {language === "en" ? "closes" : "fecha"}
          </span>
        </p>
      </div>
    </div>
  );
}
