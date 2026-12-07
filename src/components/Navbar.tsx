"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ChromeWebStoreIcon } from "@/components/StoreIcons";
import { LINKS } from "@/lib/i18n";

export function Navbar({ isPrivacyPage = false }: { isPrivacyPage?: boolean }) {
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navPrefix = isPrivacyPage ? "/" : "";

  const links = [
    { href: `${navPrefix}#capabilities`, label: t.nav.capabilities },
    { href: `${navPrefix}#sandbox`, label: t.nav.sandbox },
    { href: `${navPrefix}#models`, label: t.nav.models },
    { href: "/privacy", label: t.nav.privacy },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="z-container pt-4">
        <div className="flex h-[58px] items-center justify-between rounded-full border border-white/[0.09] bg-[#0f0d0d]/75 px-3.5 backdrop-blur-xl sm:px-5">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full py-1 pr-2 text-white transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/zestly-logo.svg"
              alt="Zestly"
              width={28}
              height={28}
              priority
              className="h-7 w-7 rounded-[7px]"
            />
            <span className="font-display text-[22px] leading-none tracking-[-0.02em] text-white">
              Zestly
            </span>
          </Link>

          {/* Center nav links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
          >
            {links.map((item) =>
              item.href.startsWith("/") && !item.href.includes("#") ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-1.5 text-[14px] font-normal text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-1.5 text-[14px] font-normal text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Bilingual EN / VI pill switch */}
            <div
              role="group"
              aria-label="Language switch"
              className="flex items-center rounded-full border border-white/[0.1] bg-[#171615] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-white text-black font-medium"
                    : "text-[#878686] hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("vi")}
                aria-pressed={locale === "vi"}
                className={`rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  locale === "vi"
                    ? "bg-white text-black font-medium"
                    : "text-[#878686] hover:text-white"
                }`}
              >
                VI
              </button>
            </div>

            <a
              href={LINKS.chromeWebStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-light hidden !py-2 !px-4 !text-[13px] sm:inline-flex"
            >
              <ChromeWebStoreIcon className="h-4 w-4 shrink-0" />
              <span>{t.nav.install}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#171615] text-white md:hidden cursor-pointer"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen ? (
          <div className="mt-2 rounded-[16px] border border-white/[0.1] bg-[#171615]/95 p-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full px-4 py-2.5 text-[15px] text-white/90 hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={LINKS.chromeWebStore}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-pill-light mt-2 w-full"
              >
                <ChromeWebStoreIcon className="h-4 w-4 shrink-0" />
                <span>{t.nav.install}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
