"use client";

import Image from "next/image";
import { Check, Layers, MessageSquare, NotebookPen, Radio } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { CapabilityId } from "@/lib/i18n";

export function CapabilitiesSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<CapabilityId>("voice");

  const active =
    t.capabilities.items.find((item) => item.id === activeId) ??
    t.capabilities.items[0];

  const sidePanelIcons = [Radio, NotebookPen, MessageSquare] as const;

  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#0f0d0d] py-24 sm:py-32"
    >
      <div className="z-container">
        {/* Section header */}
        <div className="max-w-3xl">
          <p className="font-mono-eyebrow text-[#878686]">
            {t.capabilities.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(36px,4.5vw,56px)] leading-[1.12] text-white">
            {t.capabilities.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#939292]">
            {t.capabilities.subtitle}
          </p>
        </div>

        {/* Pill tab selector */}
        <div
          role="tablist"
          aria-label="Zestly translation modes"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {t.capabilities.items.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`cap-panel-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[14px] font-medium transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white text-black"
                    : "border border-white/[0.1] bg-[#171615] text-white/80 hover:border-white/[0.22] hover:text-white"
                }`}
              >
                <span
                  className={`font-mono text-[11px] ${
                    isSelected ? "text-black/60" : "text-[#878686]"
                  }`}
                >
                  {item.code}
                </span>
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Stepped Feature Panel (DESIGN.md Charcoal + Graphite layering) */}
        <div
          id={`cap-panel-${active.id}`}
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-6 rounded-[16px] border border-white/[0.08] bg-[#171615] p-5 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          {/* Copy column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:pr-4">
            <div>
              <p className="font-mono-eyebrow text-[#939292]">
                {active.eyebrow}
              </p>
              <h3 className="mt-3 text-[26px] font-normal leading-[1.25] tracking-[-0.02em] text-white sm:text-[30px]">
                {active.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#939292]">
                {active.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {active.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[14px] leading-[1.5] text-white/90"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#262828] text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-baseline gap-4 border-t border-white/[0.08] pt-6">
              <span className="text-[40px] font-normal leading-none tracking-[-0.03em] text-white">
                {active.metricValue}
              </span>
              <span className="text-[13px] leading-[1.4] text-[#878686]">
                {active.metricLabel}
              </span>
            </div>
          </div>

          {/* Product screenshot stage */}
          <div className="group lg:col-span-7">
            <div className="relative overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#000000]">
              {active.aspect === "portrait" ? (
                <div className="flex min-h-[380px] items-center justify-center bg-[#080707] p-6 sm:min-h-[460px] sm:p-10">
                  <div className="relative w-full max-w-[340px] overflow-hidden rounded-[12px] border border-white/[0.1]">
                    <Image
                      src={active.image}
                      alt={active.imageAlt}
                      width={760}
                      height={954}
                      sizes="(max-width: 1024px) 90vw, 340px"
                      className="media-zoom h-auto w-full object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080707]">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`media-zoom ${
                      active.id === "ocr"
                        ? "object-contain p-4 sm:p-8"
                        : "object-cover object-top"
                    }`}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Zestly v1.2 Side Panel Workspace highlight band */}
        <div className="mt-6 rounded-[16px] border border-white/[0.08] bg-[#171615] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0f0d0d] px-3 py-1">
                <span className="ember-dot" aria-hidden="true" />
                <span className="font-mono-eyebrow text-white">
                  {t.capabilities.sidePanelCallout.badge}
                </span>
              </div>
              <h3 className="mt-3 flex items-center gap-2.5 text-[24px] font-normal tracking-[-0.02em] text-white">
                <Layers className="h-5 w-5 text-white/75" aria-hidden="true" />
                <span>{t.capabilities.sidePanelCallout.title}</span>
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.55] text-[#939292]">
                {t.capabilities.sidePanelCallout.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-7">
              {t.capabilities.sidePanelCallout.tabs.map((tab, idx) => {
                const Icon = sidePanelIcons[idx] ?? Layers;
                return (
                  <div
                    key={tab.name}
                    className="card-lift rounded-[12px] border border-white/[0.07] bg-[#0f0d0d] p-4"
                  >
                    <div className="flex items-center gap-2 text-white">
                      <Icon className="h-4 w-4 text-white/80" aria-hidden="true" />
                      <span className="text-[15px] font-medium">{tab.name}</span>
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.45] text-[#878686]">
                      {tab.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
