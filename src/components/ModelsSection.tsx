"use client";

import Image from "next/image";
import { Globe2, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageGlyphSphere } from "@/components/ThreeUiScenes";

export function ModelsSection() {
  const { t } = useLanguage();
  const [tableTab, setTableTab] = useState<"voice" | "ocr">("voice");
  const [visualMode, setVisualMode] = useState<"3d" | "ui">("3d");

  return (
    <section
      id="models"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#0f0d0d] py-24 sm:py-32"
    >
      <div className="z-container">
        <div className="max-w-3xl">
          <p className="font-mono-eyebrow text-[#878686]">{t.models.eyebrow}</p>
          <h2 className="font-display mt-3 text-[clamp(36px,4.5vw,56px)] leading-[1.12] text-white">
            {t.models.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#939292]">
            {t.models.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: ThreeUI BallStudy 1,900-glyph 3D sphere OR real STT settings UI */}
          <div className="surface-charcoal flex flex-col justify-between p-4 sm:p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 pb-4">
              <span className="font-mono-eyebrow text-[#939292]">
                {visualMode === "3d"
                  ? "THREEUI · 1,900 GLYPHS"
                  : "SETTINGS · VOICE & TTS"}
              </span>

              <div className="flex items-center rounded-full border border-white/[0.1] bg-[#0f0d0d] p-0.5">
                <button
                  type="button"
                  onClick={() => setVisualMode("3d")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] transition-colors cursor-pointer ${
                    visualMode === "3d"
                      ? "bg-white text-black font-medium"
                      : "text-[#878686] hover:text-white"
                  }`}
                >
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>3D Sphere</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode("ui")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] transition-colors cursor-pointer ${
                    visualMode === "ui"
                      ? "bg-white text-black font-medium"
                      : "text-[#878686] hover:text-white"
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Settings UI</span>
                </button>
              </div>
            </div>

            <div className="relative min-h-[380px] flex-1 w-full overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#08090a] sm:min-h-[460px]">
              {visualMode === "3d" ? (
                <LanguageGlyphSphere />
              ) : (
                <Image
                  src="/images/options-voice-tts.png"
                  alt="Zestly built-in voice recognition and TTS dubbing settings"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-left-top"
                />
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <span className="text-[13px] text-[#878686]">
                {t.models.sphereHint}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/75">
                99+ LANGS
              </span>
            </div>
          </div>

          {/* Right column: Specialist STT v2 & 6 OCR Families Matrix */}
          <div className="surface-charcoal flex flex-col p-5 sm:p-7 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Local model catalogs"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tableTab === "voice"}
                onClick={() => setTableTab("voice")}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  tableTab === "voice"
                    ? "bg-white text-black"
                    : "border border-white/[0.1] bg-[#0f0d0d] text-white/80 hover:border-white/[0.2] hover:text-white"
                }`}
              >
                {t.models.tabVoice}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tableTab === "ocr"}
                onClick={() => setTableTab("ocr")}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  tableTab === "ocr"
                    ? "bg-white text-black"
                    : "border border-white/[0.1] bg-[#0f0d0d] text-white/80 hover:border-white/[0.2] hover:text-white"
                }`}
              >
                {t.models.tabOcr}
              </button>
            </div>

            {tableTab === "voice" ? (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-[0.08em] text-[#878686]">
                      <th className="pb-3 pr-4 font-normal">
                        {t.models.voiceHeaders.language}
                      </th>
                      <th className="pb-3 pr-4 font-normal">
                        {t.models.voiceHeaders.model}
                      </th>
                      <th className="pb-3 pr-4 font-normal">
                        {t.models.voiceHeaders.size}
                      </th>
                      <th className="pb-3 font-normal">
                        {t.models.voiceHeaders.note}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-[14px]">
                    {t.models.voiceRows.map((row) => (
                      <tr
                        key={`${row.language}-${row.model}`}
                        className="transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="py-3.5 pr-4 font-medium text-white">
                          {row.language}
                        </td>
                        <td className="py-3.5 pr-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-white/90">{row.model}</span>
                            <span className="rounded-full border border-white/[0.12] bg-[#0f0d0d] px-2 py-0.5 font-mono text-[10px] uppercase text-[#939292]">
                              {row.runtime}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-[13px] text-[#c2c0be]">
                          {row.size}
                        </td>
                        <td className="py-3.5 text-[13px] leading-[1.45] text-[#878686]">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {t.models.ocrRows.map((row) => (
                  <div
                    key={row.family}
                    className="rounded-[12px] border border-white/[0.07] bg-[#0f0d0d] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[15px] font-medium text-white">
                        {row.family}
                      </span>
                      <span className="rounded-full border border-white/[0.1] bg-[#171615] px-3 py-0.5 font-mono text-[11px] text-[#939292]">
                        {row.highlight}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.55] text-[#878686]">
                      {row.scripts}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
