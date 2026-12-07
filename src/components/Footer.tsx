"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { ChromeWebStoreIcon } from "@/components/StoreIcons";
import { LINKS } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-black py-16">
      <div className="z-container">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/zestly-logo.svg"
                alt="Zestly"
                width={28}
                height={28}
                className="h-7 w-7 rounded-[7px]"
              />
              <span className="font-display text-[24px] leading-none text-white">
                Zestly
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.6] text-[#878686]">
              {t.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono-eyebrow text-white/80">
                {t.footer.product}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#878686]">
                <li>
                  <a href="/#capabilities" className="hover:text-white">
                    {t.nav.capabilities}
                  </a>
                </li>
                <li>
                  <a href="/#sandbox" className="hover:text-white">
                    {t.nav.sandbox}
                  </a>
                </li>
                <li>
                  <a href="/#models" className="hover:text-white">
                    {t.nav.models}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-eyebrow text-white/80">
                {t.footer.resources}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#878686]">
                <li>
                  <a
                    href={LINKS.chromeWebStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <ChromeWebStoreIcon className="h-4 w-4 shrink-0" />
                    <span>Chrome Web Store</span>
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.youtubeDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    YouTube Demo
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.githubAuthor}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Zane Dev (GitHub)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-eyebrow text-white/80">
                {t.footer.legal}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#878686]">
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    {t.footer.privacyLink}
                  </Link>
                </li>
                <li>
                  <a
                    href={LINKS.privacyExternal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Public Mirror
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-7 text-[13px] text-[#6f6e6e] sm:flex-row sm:items-center">
          <p>{t.footer.authorLine}</p>
          <p>
            <a
              href="https://threeui.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#939292]"
            >
              {t.footer.threeUiCredit}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
