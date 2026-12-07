"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ChromeWebStoreIcon } from "@/components/StoreIcons";
import { LINKS } from "@/lib/i18n";

export function InstallAndFaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Browser Install / Closing Conversion Band */}
      <section
        id="install"
        className="scroll-mt-24 border-t border-white/[0.06] bg-[#0f0d0d] py-24 sm:py-32"
      >
        <div className="z-container">
          <div className="rounded-[16px] border border-white/[0.09] bg-[#171615] p-7 sm:p-12">
            <div className="max-w-3xl">
              <p className="font-mono-eyebrow text-[#878686]">
                {t.install.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-[clamp(36px,4.8vw,60px)] leading-[1.1] text-white">
                {t.install.title}
              </h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#939292]">
                {t.install.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={LINKS.chromeWebStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-light !py-3 !px-6"
                >
                  <ChromeWebStoreIcon className="h-5 w-5 shrink-0" />
                  <span>{t.install.chromeCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="font-mono-eyebrow text-[#878686]">
                  {t.install.storeNote}
                </span>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 md:grid-cols-3">
              {t.install.browsers.map((browser) => (
                <a
                  key={browser.name}
                  href={browser.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group card-lift flex flex-col justify-between rounded-[12px] border border-white/[0.07] bg-[#0f0d0d] p-5"
                >
                  <div>
                    <span className="font-mono-eyebrow text-[#878686]">
                      {browser.badge}
                    </span>
                    <h3 className="mt-2 text-[20px] font-medium text-white">
                      {browser.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#878686]">
                      {browser.detail}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-white/90 transition-colors group-hover:text-white">
                    <ChromeWebStoreIcon className="h-4 w-4 shrink-0" />
                    <span>{browser.actionLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-white/[0.06] bg-[#0f0d0d] py-20 sm:py-28">
        <div className="z-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-eyebrow text-[#878686]">{t.faq.eyebrow}</p>
              <h2 className="font-display mt-3 text-[clamp(32px,3.8vw,46px)] leading-[1.15] text-white">
                {t.faq.title}
              </h2>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
              {t.faq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[17px] font-medium leading-[1.4] text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#878686] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-white" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <p className="mt-3.5 pr-8 text-[15px] leading-[1.65] text-[#939292]">
                        {item.a}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
