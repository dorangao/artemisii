"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type ReferencePreviewProps = {
  src: string;
  alt: string;
  caption: string;
  title: string;
  openLabel: string;
  closeLabel: string;
};

const imageStyle = {
  filter: "brightness(1.4) contrast(1.48) saturate(1.06)",
  transform: "scale(1.03)",
};

export default function ReferencePreview({
  src,
  alt,
  caption,
  title,
  openLabel,
  closeLabel,
}: ReferencePreviewProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const dialogId = `${titleId}-dialog`;
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const triggerElement = triggerRef.current;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      triggerElement?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-label={openLabel}
        onClick={() => setOpen(true)}
        className="grid cursor-zoom-in overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--background-panel)] text-left transition hover:border-[var(--border-hover)] hover:bg-[var(--background-panel-hover)]"
      >
        <div
          className="relative aspect-[16/9] min-h-[164px] overflow-hidden"
          style={{ background: "var(--reference-frame-bg)" }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 23rem"
            className="object-contain object-center p-2 sm:p-3"
            style={imageStyle}
          />
          <div className="pointer-events-none absolute inset-0" style={{ background: "var(--reference-overlay)" }} />
        </div>

        <div className="grid gap-2 border-t border-[var(--reference-caption-border)] px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <span className="text-sm font-medium text-[var(--text-primary)]">{caption}</span>
          <span className="shrink-0 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--accent-teal)]">
            {openLabel}
          </span>
        </div>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/72 px-4 py-5 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            id={dialogId}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="grid w-full max-w-6xl overflow-hidden rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--elevated-shadow)]"
            style={{ background: "var(--background-elevated)" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-faint)] px-4 py-4 sm:px-5">
              <div className="grid gap-1">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-subtle)]">{caption}</p>
                <h2 id={titleId} className="text-lg font-semibold text-[var(--text-strong)] sm:text-xl">
                  {title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-[8px] border border-[var(--border-chip)] bg-[var(--background-panel)] px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-chip-hover)] hover:bg-[var(--background-panel-hover)] hover:text-[var(--text-primary)]"
              >
                {closeLabel}
              </button>
            </div>

            <div
              className="relative flex h-[min(78vh,760px)] min-h-[320px] items-center justify-center overflow-hidden px-3 py-3 sm:px-5 sm:py-5"
              style={{ background: "var(--reference-frame-bg)" }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                className="object-contain object-center p-2 sm:p-5"
                style={imageStyle}
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
