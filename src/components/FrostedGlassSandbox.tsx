"use client";

import Image from "next/image";
import { Cpu, Focus, Mic, Moon, ScanText, Sun, Video } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const DOCK_ICONS = {
  area: ScanText,
  live: Video,
  voice: Mic,
  picker: Focus,
} as const;

export function FrostedGlassSandbox() {
  const { t } = useLanguage();
  const [opacity, setOpacity] = useState(64);
  const [blurPx, setBlurPx] = useState(28);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeModeId, setActiveModeId] = useState<string>("voice");

  const activeMode =
    t.sandbox.dockModes.find((m) => m.id === activeModeId) ??
    t.sandbox.dockModes[2];

  const isDark = theme === "dark";
  const overlayBg = isDark
    ? `rgba(15, 13, 13, ${(opacity / 100).toFixed(2)})`
    : `rgba(248, 247, 245, ${(opacity / 100).toFixed(2)})`;
  const overlayBorder = isDark
    ? "rgba(255, 255, 255, 0.14)"
    : "rgba(15, 13, 13, 0.14)";
  const primaryText = isDark ? "#ffffff" : "#0f0d0d";
  const mutedText = isDark ? "rgba(255,255,255,0.68)" : "rgba(15,13,13,0.64)";

  return (
    <section
      id="sandbox"
      className="scroll-mt-24 border-t border-white/[0.06] bg-[#0f0d0d] py-24 sm:py-32"
    >
      <div className="z-container">
        <div className="max-w-3xl">
          <p className="font-mono-eyebrow text-[#878686]">
            {t.sandbox.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(36px,4.5vw,56px)] leading-[1.12] text-white">
            {t.sandbox.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[#939292]">
            {t.sandbox.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls card */}
          <div className="surface-charcoal flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
            <div className="space-y-6">
              {/* Opacity slider */}
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <label
                    htmlFor="zestly-opacity-slider"
                    className="text-[14px] font-medium text-white"
                  >
                    {t.sandbox.opacityLabel}
                  </label>
                  <span className="font-mono text-[13px] text-[#939292]">
                    {opacity}%
                  </span>
                </div>
                <input
                  id="zestly-opacity-slider"
                  type="range"
                  min={10}
                  max={95}
                  step={1}
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  className="z-slider"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#6f6e6e]">
                  <span>10%</span>
                  <span>95%</span>
                </div>
              </div>

              {/* Blur slider */}
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <label
                    htmlFor="zestly-blur-slider"
                    className="text-[14px] font-medium text-white"
                  >
                    {t.sandbox.blurLabel}
                  </label>
                  <span className="font-mono text-[13px] text-[#939292]">
                    {blurPx}px
                  </span>
                </div>
                <input
                  id="zestly-blur-slider"
                  type="range"
                  min={0}
                  max={80}
                  step={1}
                  value={blurPx}
                  onChange={(e) => setBlurPx(Number(e.target.value))}
                  className="z-slider"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#6f6e6e]">
                  <span>0px</span>
                  <span>80px</span>
                </div>
              </div>

              {/* Theme switch */}
              <div className="flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="text-[14px] font-medium text-white">
                  {t.sandbox.themeLabel}
                </span>
                <div className="flex items-center rounded-full border border-white/[0.1] bg-[#0f0d0d] p-0.5">
                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                      isDark
                        ? "bg-white text-black font-medium"
                        : "text-[#878686] hover:text-white"
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.sandbox.themeDark}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                      !isDark
                        ? "bg-white text-black font-medium"
                        : "text-[#878686] hover:text-white"
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.sandbox.themeLight}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mode selector pills */}
            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <p className="text-[13px] text-[#878686]">
                {t.sandbox.dockCaption}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {t.sandbox.dockModes.map((mode) => {
                  const Icon =
                    DOCK_ICONS[mode.id as keyof typeof DOCK_ICONS] ?? ScanText;
                  const selected = mode.id === activeMode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveModeId(mode.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                        selected
                          ? "bg-white text-black font-medium"
                          : "border border-white/[0.1] bg-[#0f0d0d] text-white/80 hover:border-white/[0.2] hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live frosted overlay canvas */}
          <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[16px] border border-white/[0.08] bg-black lg:col-span-7">
            {/* Clean black-hole video frame backdrop */}
            <Image
              src="/media/sandbox-backdrop.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center opacity-90"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.68) 100%)",
              }}
            />

            {/* Top status chip */}
            <div className="relative z-10 flex items-center justify-between p-5">
              <span className="glass-pill font-mono-eyebrow text-white/90">
                <span className="ember-dot" aria-hidden="true" />
                {t.sandbox.livePreviewBadge}
              </span>
              <span className="glass-pill font-mono-eyebrow text-white/90">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                {t.sandbox.gpuPill}
              </span>
            </div>

            {/* Live Frosted Glass Overlay Card responding to sliders */}
            <div className="relative z-10 flex items-end justify-between gap-4 p-5 pt-16 sm:p-7 sm:pt-20">
              <div
                className="w-full max-w-xl rounded-[16px] p-5 transition-colors duration-200"
                style={{
                  backgroundColor: overlayBg,
                  backdropFilter: `blur(${blurPx}px)`,
                  WebkitBackdropFilter: `blur(${blurPx}px)`,
                  border: `1px solid ${overlayBorder}`,
                  color: primaryText,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="ember-dot" aria-hidden="true" />
                    <span className="text-[13px] font-medium">
                      {activeMode.label}
                    </span>
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]"
                    style={{
                      border: `1px solid ${overlayBorder}`,
                      color: mutedText,
                    }}
                  >
                    {opacity}% · {blurPx}px
                  </span>
                </div>

                <p
                  className="text-[14px] leading-[1.5]"
                  style={{ color: mutedText }}
                >
                  {activeMode.sampleSource}
                </p>
                <p
                  className="mt-2 text-[18px] font-normal leading-[1.45] sm:text-[20px]"
                  style={{ color: primaryText }}
                >
                  {activeMode.sampleTranslated}
                </p>

                <div
                  className="mt-4 border-t pt-3 font-mono text-[11px]"
                  style={{
                    borderColor: overlayBorder,
                    color: mutedText,
                  }}
                >
                  {activeMode.meta}
                </div>
              </div>

              {/* Compact 4-icon Quick-Action Floating Dock (right edge, exact Zestly UX) */}
              <div
                aria-label="Quick-Action Floating Dock"
                className="hidden flex-col gap-1.5 rounded-full p-1.5 sm:flex"
                style={{
                  backgroundColor: overlayBg,
                  backdropFilter: `blur(${blurPx}px)`,
                  WebkitBackdropFilter: `blur(${blurPx}px)`,
                  border: `1px solid ${overlayBorder}`,
                }}
              >
                {t.sandbox.dockModes.map((mode) => {
                  const Icon =
                    DOCK_ICONS[mode.id as keyof typeof DOCK_ICONS] ?? ScanText;
                  const selected = mode.id === activeMode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      title={mode.label}
                      aria-label={mode.label}
                      onClick={() => setActiveModeId(mode.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-full transition-all cursor-pointer"
                      style={{
                        backgroundColor: selected
                          ? primaryText
                          : "transparent",
                        color: selected
                          ? isDark
                            ? "#000000"
                            : "#ffffff"
                          : primaryText,
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
