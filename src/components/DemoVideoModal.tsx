"use client";

import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { LINKS } from "@/lib/i18n";

const YOUTUBE_EMBED_URL =
  "https://www.youtube-nocookie.com/embed/1eJye1QFEXc?autoplay=1&rel=0&modestbranding=1";

export function DemoVideoModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.modal.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-[16px] border border-white/[0.12] bg-[#0f0d0d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="ember-dot shrink-0" aria-hidden="true" />
            <span className="font-mono-eyebrow truncate text-white/90">
              {t.modal.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={LINKS.youtubeDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#171615] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-white/85 transition-colors hover:border-white/[0.25] hover:text-white"
            >
              <span>YouTube</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-[#171615] text-white transition-colors hover:bg-white hover:text-black cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={YOUTUBE_EMBED_URL}
            title={t.modal.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
