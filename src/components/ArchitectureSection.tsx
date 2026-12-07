"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  LocalPipelineStage,
  type DiagnosticsVariant,
} from "@/components/ThreeUiScenes";

const PIPELINE_IDS: DiagnosticsVariant[] = ["layers", "nodes", "flow"];

export function ArchitectureSection() {
  const { t } = useLanguage();
  const [diagVariant, setDiagVariant] = useState<DiagnosticsVariant>("layers");

  return (
    <section
      id="architecture"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#0f0d0d] py-24 sm:py-32"
    >
      <div className="z-container">
        <div className="max-w-3xl">
          <p className="font-mono-eyebrow text-[#878686]">
            {t.architecture.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(36px,4.5vw,56px)] leading-[1.12] text-white">
            {t.architecture.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#939292]">
            {t.architecture.subtitle}
          </p>
        </div>

        {/* Top asymmetric band: Single Ember Red Accent Card (DESIGN.md rule) + ThreeUI DiagnosticsPanel */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* The ONE Ember Red accent surface in this viewport */}
          <div className="flex flex-col justify-between rounded-[16px] bg-[#fe2c02] p-7 text-white sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-white/85">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.architecture.emberCard.eyebrow}</span>
              </div>
              <div className="mt-7 text-[52px] font-normal leading-none tracking-[-0.03em] text-white sm:text-[60px]">
                {t.architecture.emberCard.stat}
              </div>
              <div className="mt-2 text-[22px] font-normal leading-[1.25] text-white">
                {t.architecture.emberCard.title}
              </div>
              <p className="mt-4 text-[15px] leading-[1.6] text-white/90">
                {t.architecture.emberCard.description}
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/privacy"
                className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[14px] font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                <span>{t.architecture.privacyCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* ThreeUI DiagnosticsPanel visualizing local pipeline */}
          <div className="surface-charcoal flex flex-col justify-between p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <span className="font-mono-eyebrow text-[#939292]">
                {t.architecture.pipelineEyebrow}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {PIPELINE_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setDiagVariant(id)}
                    className={`rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                      diagVariant === id
                        ? "bg-white text-black font-medium"
                        : "border border-white/[0.1] bg-[#0f0d0d] text-[#878686] hover:text-white"
                    }`}
                  >
                    {t.architecture.pipelineModes[id]}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative h-[320px] w-full overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#060606] sm:h-[360px]">
              <LocalPipelineStage variant={diagVariant} />
            </div>
          </div>
        </div>

        {/* 3 Raised Charcoal Architecture Pillars */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.architecture.pillars.map((pillar) => (
            <div
              key={pillar.code}
              className="surface-charcoal card-lift p-6"
            >
              <span className="font-mono-eyebrow text-[#878686]">
                {pillar.code}
              </span>
              <h3 className="mt-2.5 text-[20px] font-medium leading-[1.3] text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#878686]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Monochrome compatible provider strip (DESIGN.md Logo Strip restraint) */}
        <div className="mt-12 border-t border-white/[0.07] pt-8 text-center">
          <p className="font-mono-eyebrow text-[#6f6e6e]">
            {t.architecture.providersLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
