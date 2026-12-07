"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { DemoVideoModal } from "@/components/DemoVideoModal";
import { useLanguage } from "@/components/LanguageProvider";
import { ChromeWebStoreIcon } from "@/components/StoreIcons";
import { HeroEmberStage } from "@/components/ThreeUiScenes";
import { LINKS } from "@/lib/i18n";

export function HeroSection() {
  const { t } = useLanguage();
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-black pt-24 pb-10 sm:pt-28 sm:pb-12">
      {/* ThreeUI EmberStorm 12,000-particle 3D WebGL scene */}
      <HeroEmberStage />

      {/* Center hero editorial stack */}
      <div className="z-container relative z-10 flex flex-1 flex-col items-center justify-center py-8 text-center sm:py-12">
        <div className="glass-pill hero-enter mb-7">
          <span className="ember-dot" aria-hidden="true" />
          <span className="font-mono-eyebrow text-white/95">
            {t.hero.badge}
          </span>
        </div>

        <h1 className="font-display hero-enter-delay-1 max-w-4xl text-[clamp(44px,6.4vw,76px)] leading-[1.06] text-white">
          <span className="block">{t.hero.headlineLine1}</span>
          <span className="block text-white/92">{t.hero.headlineLine2}</span>
        </h1>

        <p className="hero-enter-delay-2 mt-6 max-w-2xl text-[16px] leading-[1.6] text-[#c2c0be] sm:text-[17px]">
          {t.hero.subtext}
        </p>

        <div className="hero-enter-delay-3 mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={LINKS.chromeWebStore}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-light !py-2.5 !px-6"
          >
            <ChromeWebStoreIcon className="h-5 w-5 shrink-0" />
            <span>{t.hero.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="btn-pill-dark !py-2.5 !px-6"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{t.hero.secondaryCta}</span>
          </button>
        </div>

        <p className="hero-enter-delay-3 font-mono-eyebrow mt-6 text-[#878686]">
          {t.hero.browsersLabel}
        </p>
      </div>

      {/* Bottom bar: Floating Video Preview Card + Stat Callouts (DESIGN.md hero pattern) */}
      <div className="z-container relative z-10 mt-6">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          {/* Floating Video Preview Card (bottom-left) */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="group surface-glass card-lift flex w-full items-center gap-4 p-3 text-left cursor-pointer"
            >
              <div className="relative h-[78px] w-[132px] shrink-0 overflow-hidden rounded-[8px] border border-white/10 bg-black">
                <Image
                  src="/media/zestly-demo-poster.jpg"
                  alt=""
                  fill
                  sizes="132px"
                  className="media-zoom object-cover"
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/20">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:scale-105">
                    <Play
                      className="ml-0.5 h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>

              <div className="min-w-0 flex-1 pr-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-eyebrow text-white">
                    {t.hero.videoCardTag}
                  </span>
                  <span className="font-mono-eyebrow hidden text-[#878686] sm:inline">
                    · {t.hero.videoCardDuration}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[14px] leading-[1.4] text-[#c2c0be]">
                  {t.hero.videoCardTitle}
                </p>
              </div>
            </button>
          </div>

          {/* 4 Numerical Proof Points (Stat Callouts from DESIGN.md) */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7 lg:pl-6">
            {t.hero.stats.map((stat) => (
              <div
                key={stat.value}
                className="border-t border-white/[0.09] pt-3.5"
              >
                <div className="text-[32px] font-normal leading-none tracking-[-0.03em] text-white sm:text-[38px]">
                  {stat.value}
                </div>
                <p className="mt-2 text-[13px] leading-[1.4] text-[#878686]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <DemoVideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
