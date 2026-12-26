"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  ARCHIVE_PLATES,
  CONTACT,
  FULL_TECH_STACK,
  JOURNALS,
  PROJECTS,
  type SceneIndex,
} from "@/lib/portfolio-data";
import { IsometricVisual } from "./IsometricVisual";
import { IsometricSceneEmblem } from "./IsometricSceneEmblem";

const SECTIONS: {
  idx: SceneIndex;
  label: string;
  leftPct: number;
  rightPct: number;
  topPct: number;
  bottomPct: number;
  fullHoriz: boolean;
  vertBottomPct: number;
  leftSplitPct: number | null;
  rightSplitPct: number | null;
}[] = [
  { idx: 0, label: "Home", leftPct: 32, rightPct: 68, topPct: 14, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: 50, rightSplitPct: 78 },
  { idx: 2, label: "Projects", leftPct: 25, rightPct: 75, topPct: 14, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: null, rightSplitPct: null },
  { idx: 3, label: "Log", leftPct: 32, rightPct: 68, topPct: 18, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: 20, rightSplitPct: null },
  { idx: 4, label: "Archive", leftPct: 32, rightPct: 68, topPct: 18, bottomPct: 79, fullHoriz: true, vertBottomPct: 79, leftSplitPct: null, rightSplitPct: null },
];

const GUIDE_TRANSITION =
  "transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function slotClass(active: boolean) {
  return `absolute overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-all duration-300 ease-out ${
    active
      ? "opacity-100 translate-y-0 pointer-events-auto"
      : "opacity-0 translate-y-1.5 pointer-events-none"
  }`;
}

function ArrowUpRight({ className = "w-2.5 h-2.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 8L8 2M8 2H3.2M8 2V6.8" />
    </svg>
  );
}

type IconName =
  | "linkedin"
  | "github"
  | "whatsapp"
  | "mail"
  | "briefcase"
  | "cap"
  | "pin"
  | "globe"
  | "grid"
  | "chat"
  | "cloud"
  | "server"
  | "code"
  | "shield";

function UiIcon({
  name,
  className = "w-[14px] h-[14px] shrink-0",
}: {
  name: IconName;
  className?: string;
}) {
  switch (name) {
    case "linkedin":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
          <path d="M2.5 1.5A1.5 1.5 0 1 1 2.5 4.5a1.5 1.5 0 0 1 0-3ZM1.2 5.8h2.6V14H1.2V5.8Zm4.2 0h2.5v1.1h.04c.35-.66 1.2-1.35 2.46-1.35 2.63 0 3.12 1.73 3.12 3.98V14h-2.6v-3.96c0-.95-.02-2.16-1.32-2.16-1.32 0-1.52 1.03-1.52 2.1V14H5.4V5.8Z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
          <path d="M8 1.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.47-.15.47-.33v-1.2c-1.9.41-2.3-.92-2.3-.92-.31-.79-.76-1-.76-1-.62-.43.05-.42.05-.42.69.05 1.05.71 1.05.71.61 1.05 1.6.75 1.99.57.06-.44.24-.75.43-.92-1.52-.17-3.12-.76-3.12-3.38 0-.75.27-1.36.7-1.84-.07-.17-.3-.87.07-1.81 0 0 .58-.19 1.88.7a6.5 6.5 0 0 1 3.42 0c1.3-.89 1.88-.7 1.88-.7.37.94.14 1.64.07 1.81.44.48.7 1.09.7 1.84 0 2.63-1.6 3.2-3.13 3.37.25.21.46.63.46 1.27v1.88c0 .18.12.4.47.33A6.8 6.8 0 0 0 8 1.2Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">
          <path d="M8 1.8a6.1 6.1 0 0 0-5.22 9.28L2 14.2l3.2-.75A6.1 6.1 0 1 0 8 1.8Z" strokeLinejoin="round" />
          <path d="M5.9 5.5c.2-.2.6-.1.8.2l.4.8c.1.2 0 .5-.2.6l-.3.3c.3.7 1.1 1.5 1.8 1.8l.3-.3c.2-.2.4-.2.6-.1l.8.4c.3.2.4.6.2.8l-.4.4c-.4.4-1.1.4-1.8.1a6.5 6.5 0 0 1-2.8-2.8c-.3-.7-.3-1.4.1-1.8l.5-.4Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <rect x="1.8" y="3.2" width="12.4" height="9.6" rx="1" />
          <path d="m2.2 4 5.8 4.4L13.8 4" strokeLinejoin="round" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <rect x="1.8" y="4.8" width="12.4" height="8.6" rx="1" />
          <path d="M5.6 4.8V3.2a1 1 0 0 1 1-1h2.8a1 1 0 0 1 1 1v1.6M1.8 8.2h12.4" />
        </svg>
      );
    case "cap":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <path d="M8 2.6 1.5 6 8 9.4 14.5 6 8 2.6Z" strokeLinejoin="round" />
          <path d="M3.8 7.4v3.4c0 .8 1.9 2 4.2 2s4.2-1.2 4.2-2V7.4M14.5 6v4.2" strokeLinecap="round" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <path d="M8 14.2s4.6-4.2 4.6-7.6a4.6 4.6 0 1 0-9.2 0c0 3.4 4.6 7.6 4.6 7.6Z" strokeLinejoin="round" />
          <circle cx="8" cy="6.5" r="1.5" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">
          <circle cx="8" cy="8" r="6" />
          <path d="M2.2 8h11.6M8 2a9.5 9.5 0 0 1 0 12M8 2a9.5 9.5 0 0 0 0 12" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <rect x="2" y="2" width="4.8" height="4.8" rx="0.5" />
          <rect x="9.2" y="2" width="4.8" height="4.8" rx="0.5" />
          <rect x="2" y="9.2" width="4.8" height="4.8" rx="0.5" />
          <rect x="9.2" y="9.2" width="4.8" height="4.8" rx="0.5" />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <path d="M2.5 3.2h11a1 1 0 0 1 1 1v6.4a1 1 0 0 1-1 1H6.5l-3.4 2.6v-2.6h-.6a1 1 0 0 1-1-1V4.2a1 1 0 0 1 1-1Z" strokeLinejoin="round" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <path d="M4.5 12h7.2a2.8 2.8 0 0 0 .3-5.58A3.8 3.8 0 0 0 4.8 5.2 2.9 2.9 0 0 0 4.5 12Z" strokeLinejoin="round" />
        </svg>
      );
    case "server":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <rect x="2" y="2.5" width="12" height="4" rx="0.6" />
          <rect x="2" y="9.5" width="12" height="4" rx="0.6" />
          <circle cx="4.6" cy="4.5" r="0.6" fill="currentColor" stroke="none" />
          <circle cx="4.6" cy="11.5" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3.5l-2 9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className={className} aria-hidden="true">
          <path d="M8 1.8 13 3.8v3.9c0 3.2-2.1 5.6-5 6.5-2.9-.9-5-3.3-5-6.5V3.8L8 1.8Z" strokeLinejoin="round" />
          <path d="m6 8 1.4 1.4L10.3 6.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function BaselineHero() {
  const [scene, setScene] = useState<SceneIndex>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeJournal, setActiveJournal] = useState(JOURNALS[0].num);
  const [rightPanel, setRightPanel] = useState<"default" | "log" | "projects" | "archive">("default");
  const [activePlateIdx, setActivePlateIdx] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [wibTime, setWibTime] = useState<string>("");

  useEffect(() => {
    const formatWib = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
    const id = requestAnimationFrame(() => setWibTime(formatWib()));
    const interval = window.setInterval(() => setWibTime(formatWib()), 1000);
    return () => {
      cancelAnimationFrame(id);
      window.clearInterval(interval);
    };
  }, []);

  const copyEmail = useCallback(() => {
    if (!navigator.clipboard?.writeText) {
      window.location.href = `mailto:${CONTACT.email}`;
      return;
    }
    navigator.clipboard
      .writeText(CONTACT.email)
      .then(() => {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 1800);
      })
      .catch(() => {
        window.location.href = `mailto:${CONTACT.email}`;
      });
  }, []);

  const goTo = useCallback((next: SceneIndex) => {
    setMobileMenuOpen(false);
    // Mobile switches full-screen sections; desktop stays on Home and swaps rightPanel in-place.
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setScene(next);
      return;
    }
    setScene(0);
    if (next === 0) setRightPanel("default");
    else if (next === 2) setRightPanel("projects");
    else if (next === 3) setRightPanel("log");
    else if (next === 4) setRightPanel("archive");
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activePlateIdx !== null) {
        if (e.key === "Escape") setActivePlateIdx(null);
        if (e.key === "ArrowRight") setActivePlateIdx((p) => (p === null ? null : (p + 1) % ARCHIVE_PLATES.length));
        if (e.key === "ArrowLeft") setActivePlateIdx((p) => (p === null ? null : (p - 1 + ARCHIVE_PLATES.length) % ARCHIVE_PLATES.length));
        return;
      }
      if (e.key === "Escape" && (rightPanel !== "default" || scene !== 0)) {
        setRightPanel("default");
        setScene(0);
        return;
      }
      if (e.key === "Escape" && contactOpen) {
        setContactOpen(false);
        return;
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        if (e.key === "1") { e.preventDefault(); goTo(0); }
        else if (e.key === "2") { e.preventDefault(); goTo(2); }
        else if (e.key === "3") { e.preventDefault(); goTo(3); }
        else if (e.key === "4") { e.preventDefault(); goTo(4); }
        else if (e.key === "5" || e.key === "8") { e.preventDefault(); setContactOpen(true); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePlateIdx, contactOpen, rightPanel, scene, goTo]);

  const currentSection = SECTIONS.find((s) => s.idx === scene) ?? SECTIONS[0];
  const currentStepIdx = Math.max(0, SECTIONS.findIndex((s) => s.idx === scene));
  const activeLabel = currentSection.label.toLowerCase();
  const activeJournalItem = JOURNALS.find((j) => j.num === activeJournal) ?? JOURNALS[0];

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] overflow-hidden bg-[#fbfaf6] text-[#0f2736]">
      {/* Subtle terracotta progress accent */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[3px] z-50 bg-[#b85c44] transition-all duration-300 ease-out"
        style={{ width: `${((currentStepIdx + 1) / SECTIONS.length) * 100}%` }}
      />

      {/* DESKTOP STUDIO: Single-page canvas with centered PC and in-place right panel */}
      <div className="hidden md:flex flex-col w-full h-full overflow-hidden">
        <main className="relative flex-1 min-h-0 w-full overflow-hidden">
          {/* Two vertical guidelines flanking the centered computer */}
          <div
            aria-hidden="true"
            style={{ left: `${currentSection.leftPct}%`, height: `${currentSection.vertBottomPct}%` }}
            className={`pointer-events-none absolute top-0 w-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION}`}
          />
          <div
            aria-hidden="true"
            style={{ left: `${currentSection.rightPct}%`, height: `${currentSection.vertBottomPct}%` }}
            className={`pointer-events-none absolute top-0 w-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION}`}
          />

          {/* Top & Bottom horizontal lines */}
          <div
            aria-hidden="true"
            style={{
              top: `${currentSection.topPct}%`,
              left: currentSection.fullHoriz ? "0%" : `${currentSection.leftPct}%`,
              right: currentSection.fullHoriz ? "0%" : `${100 - currentSection.rightPct}%`,
            }}
            className={`pointer-events-none absolute h-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION}`}
          />
          <div
            aria-hidden="true"
            style={{
              top: `${currentSection.bottomPct}%`,
              left: currentSection.fullHoriz ? "0%" : `${currentSection.leftPct}%`,
              right: currentSection.fullHoriz ? "0%" : `${100 - currentSection.rightPct}%`,
            }}
            className={`pointer-events-none absolute h-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION}`}
          />

          {/* Per-wing gliding horizontal dividers */}
          <div
            aria-hidden="true"
            style={{
              top: `${currentSection.leftSplitPct ?? 50}%`,
              width: `${currentSection.leftPct}%`,
            }}
            className={`pointer-events-none absolute left-0 h-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION} ${
              currentSection.leftSplitPct !== null ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            aria-hidden="true"
            style={{
              top: `${currentSection.rightSplitPct ?? 50}%`,
              left: `${currentSection.rightPct}%`,
              right: 0,
            }}
            className={`pointer-events-none absolute h-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION} ${
              currentSection.rightSplitPct !== null && rightPanel === "default" ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Crosshair '+' markers at real line intersections */}
          {[
            { id: "tl", x: currentSection.leftPct, y: currentSection.topPct, show: true },
            { id: "tr", x: currentSection.rightPct, y: currentSection.topPct, show: true },
            { id: "bl", x: currentSection.leftPct, y: currentSection.bottomPct, show: true },
            { id: "br", x: currentSection.rightPct, y: currentSection.bottomPct, show: true },
            { id: "ls", x: currentSection.leftPct, y: currentSection.leftSplitPct ?? 50, show: currentSection.leftSplitPct !== null },
            { id: "rs", x: currentSection.rightPct, y: currentSection.rightSplitPct ?? 50, show: currentSection.rightSplitPct !== null && rightPanel === "default" },
          ].map((pt) => (
            <svg
              key={pt.id}
              aria-hidden="true"
              viewBox="0 0 15 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 w-[15px] h-[15px] text-[#0f2736]/55 ${GUIDE_TRANSITION} ${
                pt.show ? "opacity-100" : "opacity-0"
              }`}
            >
              <path d="M7.5 1.5v12M1.5 7.5h12" />
            </svg>
          ))}

          {/* ================= CENTER STILL COMPUTER HUB ================= */}
          <div className="pointer-events-none absolute inset-x-[32%] top-[18%] bottom-[20%] z-20 flex flex-col items-center justify-center px-3">
            <div className="pointer-events-auto w-full flex flex-col items-center gap-1.5">
              <IsometricVisual
                active={activePlateIdx === null && !contactOpen}
                sectionLabel={scene === 0 ? "hello." : activeLabel}
                activeScene={scene}
                onSelectScene={goTo}
                talkOpen={contactOpen}
                onOpenTalk={() => setContactOpen(true)}
              />
            </div>
          </div>

          {/* ================= VIEW 0: HOME + ABOUT MERGED (Zero Duplication) ================= */}
          <div aria-hidden={scene !== 0} className="contents">
            {/* Top-Left: Sea Photo (hero.webp) behind Headline & Bio */}
            <section className={`group ${slotClass(scene === 0)} left-0 top-0 w-[32%] h-[50%] overflow-hidden bg-[#0f2736] px-7 py-6 flex flex-col justify-end`}>
              <Image
                src="/images/portfolio/hero.webp"
                alt="M. Dwihardik Kusuma Putra overlooking the sea"
                fill
                priority
                unoptimized
                className="object-cover object-[22%_center] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f2736]/85 via-[#0f2736]/40 to-[#0f2736]/15 transition-opacity duration-300 group-hover:from-[#0f2736]/92" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#b85c44] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out z-10" />
              <div className="relative z-10 space-y-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                <h1 className="text-[clamp(24px,2.3vw,34px)] font-normal leading-[1.02] tracking-[-0.035em] text-[#f2ede0]/70">
                  Making things work,
                  <br />
                  <span className="text-[#f2ede0]">then making them matter.</span>
                </h1>
                <p className="text-[12.5px] leading-[1.45] text-[#f2ede0]/85 max-w-[36ch]">
                  Mokhamad Dwihardik Kusuma Putra (Dyko). Cloud Operations, IT Infrastructure, and Web Engineer in Jakarta.
                </p>
              </div>
            </section>

            {/* Bottom-Left: Full Stack Matrix + CTAs */}
            <section className={`${slotClass(scene === 0)} left-0 top-[50%] w-[32%] h-[50%] px-7 py-6 flex flex-col justify-between gap-4`}>
              <div className="space-y-3 text-[12px]">
                <p className="text-[11px] text-[#0f2736]/55">Core Stack</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 leading-[1.4]">
                  <div className="flex items-start gap-2 p-1.5 -m-1.5 hover:bg-[#0f2736]/[0.045] hover:translate-x-0.5 transition-all duration-200">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className="w-[15px] h-[15px] mt-0.5 shrink-0 text-[#b85c44]" aria-hidden="true">
                      <path d="M4.5 12h7.2a2.8 2.8 0 0 0 .3-5.58A3.8 3.8 0 0 0 4.8 5.2 2.9 2.9 0 0 0 4.5 12Z" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <p className="font-medium text-[#0f2736]">Cloud &amp; Ops</p>
                      <p className="text-[#0f2736]/70">Tencent Cloud, TKE, TCOP, Grafana, APM, CLS SQL</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-1.5 -m-1.5 hover:bg-[#0f2736]/[0.045] hover:translate-x-0.5 transition-all duration-200">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className="w-[15px] h-[15px] mt-0.5 shrink-0 text-[#1b435c]" aria-hidden="true">
                      <rect x="2" y="2.5" width="12" height="4" rx="0.6" />
                      <rect x="2" y="9.5" width="12" height="4" rx="0.6" />
                      <circle cx="4.6" cy="4.5" r="0.6" fill="currentColor" stroke="none" />
                      <circle cx="4.6" cy="11.5" r="0.6" fill="currentColor" stroke="none" />
                    </svg>
                    <div>
                      <p className="font-medium text-[#0f2736]">Infra &amp; Network</p>
                      <p className="text-[#0f2736]/70">Linux, TrueNAS, ZFS, Nextcloud, MikroTik, VLAN</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-1.5 -m-1.5 hover:bg-[#0f2736]/[0.045] hover:translate-x-0.5 transition-all duration-200">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className="w-[15px] h-[15px] mt-0.5 shrink-0 text-[#0f2736]" aria-hidden="true">
                      <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3.5l-2 9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <p className="font-medium text-[#0f2736]">Web &amp; Backend</p>
                      <p className="text-[#0f2736]/70">Next.js, React, TypeScript, Laravel, Tailwind</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-1.5 -m-1.5 hover:bg-[#0f2736]/[0.045] hover:translate-x-0.5 transition-all duration-200">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" className="w-[15px] h-[15px] mt-0.5 shrink-0 text-[#b85c44]" aria-hidden="true">
                      <path d="M8 1.8 13 3.8v3.9c0 3.2-2.1 5.6-5 6.5-2.9-.9-5-3.3-5-6.5V3.8L8 1.8Z" strokeLinejoin="round" />
                      <path d="m6 8 1.4 1.4L10.3 6.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <p className="font-medium text-[#0f2736]">Security &amp; Edge</p>
                      <p className="text-[#0f2736]/70">Cloudflare Zero Trust, SSH, ESP32, Automation</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#0f2736]/15 space-y-2">
                  <p className="text-[11px] text-[#0f2736]/55">Full Tech Stack</p>
                  <dl className="space-y-1.5 text-[11px] leading-[1.45]">
                    {FULL_TECH_STACK.map((row) => (
                      <div
                        key={row.group}
                        className="grid grid-cols-[58px_1fr] gap-2 px-1.5 -mx-1.5 py-0.5 hover:bg-[#0f2736]/[0.04] transition-colors duration-150"
                      >
                        <dt className="text-[#b85c44] font-medium shrink-0">{row.group}</dt>
                        <dd className="text-[#0f2736]/80">{row.items.join(" · ")}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => goTo(2)}
                  className="h-[36px] px-4 inline-flex items-center gap-2 bg-[#0f2736] text-[#f2ede0] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press"
                >
                  <UiIcon name="grid" className="w-[13px] h-[13px] shrink-0" />
                  <span>View selected projects</span>
                </button>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="h-[36px] px-4 inline-flex items-center gap-2 bg-[#fbfaf6] text-[#0f2736] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press"
                >
                  <UiIcon name="mail" className="w-[13px] h-[13px] shrink-0" />
                  <span>Send an email</span>
                </a>
              </div>
            </section>

            {/* Top-Center Brand Identity + Live Jakarta Clock */}
            <div className={`${slotClass(scene === 0)} left-[32%] top-0 w-[36%] h-[14%] px-4 flex flex-col items-center justify-center text-center gap-0.5`}>
              <span className="text-[14px] font-medium tracking-[-0.02em] text-[#0f2736] hover:text-[#b85c44] transition-colors duration-200 cursor-default">
                Dyko Putra
              </span>
              <span className="text-[11px] text-[#0f2736]/60">
                Cloud Operations &amp; Web Engineer
                {wibTime ? (
                  <span className="tabular-nums text-[#b85c44]"> &middot; JKT {wibTime}</span>
                ) : null}
              </span>
            </div>

            {/* Bottom-Center Quick Social Links (icon-only + one-click Copy Email feedback) */}
            <div className={`${slotClass(scene === 0)} left-[32%] bottom-0 w-[36%] h-[14%] px-4 flex flex-col items-center justify-center gap-1 text-[11.5px] text-[#0f2736]/75`}>
              <div className="flex items-center justify-center gap-6">
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-1.5 hover:text-[#b85c44] hover:-translate-y-1 transition-all duration-200"
                >
                  <UiIcon name="linkedin" className="w-[16px] h-[16px]" />
                </a>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-1.5 hover:text-[#b85c44] hover:-translate-y-1 transition-all duration-200"
                >
                  <UiIcon name="github" className="w-[16px] h-[16px]" />
                </a>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-1.5 hover:text-[#b85c44] hover:-translate-y-1 transition-all duration-200"
                >
                  <UiIcon name="whatsapp" className="w-[16px] h-[16px]" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title={`Copy ${CONTACT.email}`}
                  className="p-1.5 hover:text-[#b85c44] hover:-translate-y-0.5 transition-all"
                >
                  <UiIcon name="mail" className="w-[16px] h-[16px]" />
                </button>
              </div>
              <span
                className={`text-[10px] tracking-[0.04em] transition-opacity duration-200 ${
                  copiedEmail ? "opacity-100 text-[#b85c44]" : "opacity-0"
                }`}
              >
                Email copied: {CONTACT.email}
              </span>
            </div>

            {/* Top-Right (0..78%): Work Experience — Current Role + Previous Role in ONE unified box */}
            <section className={`${slotClass(rightPanel === "default")} right-0 top-0 w-[32%] h-[78%] px-6 py-4 flex flex-col justify-between gap-2.5`}>
              <div className="space-y-1.5 pl-2 -ml-2 pr-1 py-1 -my-1 border-l-2 border-transparent hover:border-[#b85c44] hover:bg-[#0f2736]/[0.03] transition-all duration-200">
                <div className="flex items-center justify-between text-[10.5px] text-[#0f2736]/55">
                  <span className="inline-flex items-center gap-1.5">
                    <UiIcon name="briefcase" className="w-[12.5px] h-[12.5px] text-[#b85c44]" />
                    <span>Current Role</span>
                  </span>
                  <span>Jun 2026 - Present</span>
                </div>
                <div className="space-y-0.5">
                  <h2 className="text-[15.5px] font-medium tracking-[-0.02em] text-[#0f2736]">
                    L1 Technical Support / Cloud Operations
                  </h2>
                  <p className="text-[12px] text-[#0f2736]/80">PT XLSMART Telecom Sejahtera Tbk</p>
                </div>
                <ul className="space-y-1 text-[11.5px] leading-[1.35] text-[#0f2736]/75">
                  <li>&middot; Tencent Cloud &amp; TKE monitoring via TCOP and Grafana</li>
                  <li>&middot; HTTP 5xx root-cause analysis with APM traces and CLS SQL</li>
                  <li>&middot; P0 to P4 SLA audits (100 to 120 tickets/mo in SDMT TeleOWS)</li>
                  <li>&middot; L0 handover PIC coordinating escalations to Huawei</li>
                </ul>
              </div>

              <div className="pt-3 border-t border-[#0f2736]/15 space-y-1.5">
                <div className="space-y-1.5 pl-2 -ml-2 pr-1 py-1 -my-1 border-l-2 border-transparent hover:border-[#1b435c] hover:bg-[#0f2736]/[0.03] transition-all duration-200">
                  <div className="flex items-center justify-between text-[10.5px] text-[#0f2736]/55">
                    <span className="inline-flex items-center gap-1.5">
                      <UiIcon name="briefcase" className="w-[12px] h-[12px] text-[#1b435c]" />
                      <span>Previous Role</span>
                    </span>
                    <span>Apr 2025 - Jun 2026</span>
                  </div>
                  <div className="space-y-0.5">
                    <h2 className="text-[14.5px] font-medium tracking-[-0.02em] text-[#0f2736]">
                      IT Staff &amp; Document Control
                    </h2>
                    <p className="text-[12px] text-[#0f2736]/80">PT Puri Ganesha Engineering</p>
                  </div>
                  <ul className="space-y-1 text-[11.5px] leading-[1.35] text-[#0f2736]/75">
                    <li>&middot; TrueNAS Scale &amp; Nextcloud behind Cloudflare Zero Trust Tunnel</li>
                    <li>&middot; Automated ZFS snapshots and Ubuntu 24.04 internal web apps</li>
                    <li>&middot; MikroTik SNI QoS, VLAN isolation, and firewall hardening</li>
                    <li>&middot; ESP32 biometric key cabinet with Google Sheets logging</li>
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#0f2736]/15 space-y-1.5">
                <div className="flex items-center justify-between text-[10.5px] text-[#0f2736]/55">
                  <span>Recent Logs</span>
                  <button
                    type="button"
                    onClick={() => setRightPanel("log")}
                    className="text-[#0f2736] hover:text-[#b85c44] underline underline-offset-4 transition-colors duration-150"
                  >
                    Open Log &rarr;
                  </button>
                </div>
                <ul className="divide-y divide-[#0f2736]/10">
                  {JOURNALS.map((journal) => (
                    <li key={journal.num}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveJournal(journal.num);
                          setRightPanel("log");
                        }}
                        className="w-full py-1.5 pl-0 pr-1 flex items-baseline justify-between gap-2 text-left border-l-2 border-transparent hover:border-[#b85c44] hover:bg-[#0f2736]/[0.05] hover:pl-2.5 transition-all duration-200"
                      >
                        <span className="text-[11px] text-[#0f2736] truncate">
                          <span className="text-[#0f2736]/45 tabular-nums mr-1.5">{journal.num}</span>
                          {journal.title}
                        </span>
                        <span className="text-[10px] text-[#0f2736]/50 shrink-0 tabular-nums">
                          {journal.date}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2.5 border-t border-[#0f2736]/15 space-y-2 -mx-6 -mb-4">
                <div className="px-6 flex items-center justify-between text-[10.5px] text-[#0f2736]/55">
                  <span>Selected Projects</span>
                  <button
                    type="button"
                    onClick={() => setRightPanel("projects")}
                    className="text-[#0f2736] hover:text-[#b85c44] underline underline-offset-4 transition-colors duration-150"
                  >
                    All {PROJECTS.length} &rarr;
                  </button>
                </div>
                {(() => {
                  const archi = PROJECTS[0];
                  return (
                    <a
                      href={archi.href ?? "#"}
                      target={archi.href ? "_blank" : undefined}
                      rel={archi.href ? "noopener noreferrer" : undefined}
                      className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#0f2736]/10"
                    >
                      <Image
                        src={archi.image}
                        alt={`${archi.name} preview`}
                        fill
                        unoptimized
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f2736]/85 via-[#0f2736]/15 to-transparent transition-opacity duration-300 group-hover:from-[#0f2736]/92" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#b85c44] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out z-10" />
                      <div className="absolute inset-x-0 bottom-0 px-4 py-3 flex items-end justify-between gap-2 text-left">
                        <div className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                          <p className="text-[13px] font-medium tracking-[-0.015em] text-[#f2ede0] truncate">
                            {archi.name}
                          </p>
                          <p className="text-[10.5px] text-[#f2ede0]/75 truncate">
                            {archi.tag}
                          </p>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#f2ede0]/85 mb-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e87a5e]" />
                      </div>
                    </a>
                  );
                })()}
              </div>
            </section>

            {/* Bottom-Right (78..100%): Education & Location */}
            <section className={`${slotClass(scene === 0 && rightPanel === "default")} right-0 top-[78%] w-[32%] h-[22%] px-7 py-5 flex flex-col justify-start gap-2 hover:bg-[#0f2736]/[0.025] transition-colors duration-200`}>
              <div className="flex items-center justify-between text-[11px] text-[#0f2736]/55">
                <span className="inline-flex items-center gap-1.5">
                  <UiIcon name="cap" className="w-[13px] h-[13px] text-[#1b435c]" />
                  <span>Education</span>
                </span>
                <span>2020–2024</span>
              </div>
              <div className="space-y-0.5">
                <p className="text-[13px] font-medium text-[#0f2736]">
                  D4 Informatics Engineering &middot; Politeknik Negeri Malang
                </p>
                <p className="text-[11.5px] text-[#0f2736]/65">
                  Thesis: Deep Learning CBIR (Inception V3 CNN)
                </p>
              </div>
              <div className="flex items-center gap-4 pt-1 text-[11px] text-[#0f2736]/60">
                <span className="inline-flex items-center gap-1">
                  <UiIcon name="pin" className="w-[12px] h-[12px] text-[#b85c44]" />
                  <span>Jakarta, ID (WIB)</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <UiIcon name="globe" className="w-[12px] h-[12px] text-[#1b435c]" />
                  <span>ID &middot; EN</span>
                </span>
              </div>
            </section>

            {/* Right Column In-Place Switch: Full Academic Log Reader (NO page switch, PC stays in center!) */}
            <article className={`${slotClass(scene === 0 && rightPanel === "log")} right-0 top-0 bottom-0 w-[32%] px-7 py-6 flex flex-col justify-between gap-4`}>
              {(() => {
                const inlineItem = activeJournalItem;
                const inlineIdx = JOURNALS.findIndex((j) => j.num === inlineItem.num);
                return (
                  <>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-2.5 border-b border-[#0f2736] text-[10.5px]">
                        <button
                          type="button"
                          onClick={() => setRightPanel("default")}
                          className="font-medium text-[#0f2736] underline underline-offset-4 hover:text-[#b85c44] transition-colors duration-150"
                        >
                          &larr; Back
                        </button>
                        <span className="tracking-[0.1em] uppercase text-[#0f2736]/65 tabular-nums">
                          Technical Note &middot; No. {inlineItem.num}
                        </span>
                      </div>

                      <header className="space-y-2 pb-3 border-b border-[#0f2736]/20">
                        <h2 className="text-[clamp(18px,1.6vw,22px)] font-medium leading-[1.22] tracking-[-0.02em] text-[#0f2736]">
                          {inlineItem.title}
                        </h2>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#0f2736]/65 tabular-nums">
                          <span>Author: <span className="text-[#0f2736]">M. Dwihardik Kusuma Putra</span></span>
                          <span>{inlineItem.date} &middot; {inlineItem.readTime}</span>
                        </div>
                      </header>

                      <div className="space-y-1.5">
                        <h3 className="text-[10px] tracking-[0.12em] uppercase text-[#b85c44] font-medium">
                          Abstract
                        </h3>
                        <p className="text-[13px] leading-[1.65] text-[#0f2736]/85">
                          {inlineItem.summary}
                        </p>
                      </div>

                      <figure className="space-y-1.5 pt-1">
                        <div className="relative w-full aspect-[16/9] overflow-hidden border border-[#0f2736]/30 bg-white">
                          <Image
                            src={inlineItem.image}
                            alt={inlineItem.title}
                            fill
                            unoptimized
                            className="object-contain object-center p-2"
                          />
                        </div>
                        <figcaption className="text-[10.5px] leading-[1.45] text-[#0f2736]/60 italic">
                          Fig. {Number(inlineItem.num)}. System architecture and workflow diagram for {inlineItem.title.toLowerCase()}.
                        </figcaption>
                      </figure>
                    </div>

                    <footer className="pt-3 border-t border-[#0f2736]/20 space-y-3">
                      <p className="text-[10px] leading-[1.45] text-[#0f2736]/55">
                        <span className="uppercase tracking-[0.08em] text-[#0f2736]/75">Citation: </span>
                        Putra, M. D. K. ({inlineItem.date.slice(-4)}). &ldquo;{inlineItem.title}.&rdquo; <em>dykoputra.space</em>, Note {inlineItem.num}.
                      </p>
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            const prev = JOURNALS[(inlineIdx - 1 + JOURNALS.length) % JOURNALS.length];
                            setActiveJournal(prev.num);
                          }}
                          className="h-[32px] px-3 border-2 border-[#0f2736] bg-[#fbfaf6] text-[11.5px] text-[#0f2736] ink-press"
                        >
                          &larr; Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = JOURNALS[(inlineIdx + 1) % JOURNALS.length];
                            setActiveJournal(next.num);
                          }}
                          className="h-[32px] px-3 border-2 border-[#0f2736] bg-[#fbfaf6] text-[11.5px] text-[#0f2736] ink-press"
                        >
                          Next &rarr;
                        </button>
                      </div>
                    </footer>
                  </>
                );
              })()}
            </article>

            {/* Right Column In-Place Switch: All 8 Selected Projects (edge-to-edge flush, scrollable only on short screens) */}
            <section className={`${slotClass(rightPanel === "projects")} right-0 top-0 bottom-0 w-[32%] p-0 flex flex-col justify-start`}>
              <div className="px-5 py-3 flex items-center justify-between border-b border-[#0f2736]/20 text-[10.5px] shrink-0 bg-[#fbfaf6]">
                <button
                  type="button"
                  onClick={() => setRightPanel("default")}
                  className="font-medium text-[#0f2736] underline underline-offset-4 hover:text-[#b85c44] transition-colors duration-150"
                >
                  &larr; Back
                </button>
                <span className="tracking-[0.1em] uppercase text-[#0f2736]/65 tabular-nums">
                  Selected Projects &middot; {PROJECTS.length}
                </span>
              </div>
              <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-4 gap-0">
                {PROJECTS.map((project) => {
                  const tile = (
                    <div className="relative w-full h-full overflow-hidden bg-[#0f2736]/10">
                      <Image
                        src={project.image}
                        alt={`${project.name} preview`}
                        fill
                        unoptimized
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f2736]/85 via-transparent to-transparent transition-opacity duration-300 group-hover:from-[#0f2736]/92" />
                      <div className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-transparent group-hover:ring-[#b85c44] transition-all duration-200 z-10" />
                      <div className="absolute inset-x-0 bottom-0 p-2 flex items-end justify-between gap-1 text-left">
                        <div className="min-w-0 transition-transform duration-300 group-hover:translate-x-0.5">
                          <p className="text-[11px] font-medium text-[#f2ede0] truncate">{project.name}</p>
                          <p className="text-[9.5px] text-[#f2ede0]/75 truncate">{project.tag}</p>
                        </div>
                        {project.href && (
                          <ArrowUpRight className="w-3 h-3 shrink-0 text-[#f2ede0]/85 mb-0.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e87a5e]" />
                        )}
                      </div>
                    </div>
                  );
                  return project.href ? (
                    <a key={project.name} href={project.href} target="_blank" rel="noopener noreferrer" className="group block w-full h-full overflow-hidden">
                      {tile}
                    </a>
                  ) : (
                    <div key={project.name} className="group block w-full h-full overflow-hidden">{tile}</div>
                  );
                })}
              </div>
            </section>

            {/* Right Column In-Place Switch: Visual Archive (11 Photos, edge-to-edge flush, scrollable only on short screens) */}
            <section className={`${slotClass(rightPanel === "archive")} right-0 top-0 bottom-0 w-[32%] p-0 flex flex-col justify-start`}>
              <div className="px-5 py-3 flex items-center justify-between border-b border-[#0f2736]/20 text-[10.5px] shrink-0 bg-[#fbfaf6]">
                <button
                  type="button"
                  onClick={() => setRightPanel("default")}
                  className="font-medium text-[#0f2736] underline underline-offset-4 hover:text-[#b85c44] transition-colors duration-150"
                >
                  &larr; Back
                </button>
                <span className="tracking-[0.1em] uppercase text-[#0f2736]/65 tabular-nums">
                  Visual Archive &middot; {ARCHIVE_PLATES.length}
                </span>
              </div>
              <div className="flex-1 min-h-0 grid grid-cols-3 grid-rows-4 gap-0">
                {ARCHIVE_PLATES.map((plate, index) => (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setActivePlateIdx(index)}
                    aria-label={`Open archive photo ${plate.id} full screen`}
                    className={`group relative w-full h-full overflow-hidden bg-[#0f2736]/5 p-0 border-0 ${
                      index === 10 ? "col-span-2" : ""
                    }`}
                  >
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      unoptimized
                      className="object-cover object-center brightness-[0.94] transition-all duration-500 ease-out group-hover:scale-[1.07] group-hover:brightness-100"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-transparent group-hover:ring-[#b85c44] transition-all duration-200 z-10" />
                  </button>
                ))}
              </div>
            </section>
          </div>

        </main>
      </div>

      {/* ================= MOBILE SINGLE-PAGE STUDIO ================= */}
      <div className="md:hidden h-full flex flex-col">
        <header className="px-4 pt-3 pb-2.5 border-b border-[#0f2736]/20 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => goTo(0)}
            aria-label="Dyko Putra Home"
            className="min-h-[44px] inline-flex items-center text-[15px] tracking-[-0.03em]"
          >
            Dyko Putra
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="min-h-[44px] px-3.5 inline-flex items-center bg-[#0f2736] text-[#f2ede0] border-2 border-[#0f2736] text-[12px]"
            >
              Let&apos;s Talk
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
            >
              <span className="grid grid-cols-3 gap-[4px]" aria-hidden="true">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span key={i} className="w-[4px] h-[4px] rounded-full bg-[#0f2736]" />
                ))}
              </span>
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-[68px] z-40 px-4 py-4 border-y bg-[#fbfaf6] border-[#0f2736]/25 flex flex-col gap-1"
          >
            {SECTIONS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goTo(item.idx)}
                className="text-left min-h-[44px] py-2 text-[16px] font-medium"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-5 space-y-5">
          {scene === 0 && (
            <div className="space-y-6 pb-4">
              <div className="space-y-2.5">
                <h1 className="text-[30px] font-normal leading-[1.02] tracking-[-0.03em] text-[#0f2736]/55">
                  Making things work,{" "}
                  <span className="text-[#0f2736]">then making them matter.</span>
                </h1>
                <p className="text-[13px] leading-[1.5] text-[#0f2736]/75">
                  Mokhamad Dwihardik Kusuma Putra (Dyko). Cloud Operations, IT Infrastructure, and Web Engineer in Jakarta.
                </p>
              </div>

              <div className="w-full max-w-[340px] mx-auto">
                <IsometricVisual
                  active={false}
                  sectionLabel="hello."
                  activeScene={scene}
                  onSelectScene={goTo}
                  talkOpen={contactOpen}
                  onOpenTalk={() => setContactOpen(true)}
                />
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => goTo(2)}
                  className="min-h-[42px] px-4 inline-flex items-center gap-2 bg-[#0f2736] text-[#f2ede0] border-2 border-[#0f2736] text-[12.5px] ink-press"
                >
                  <UiIcon name="grid" className="w-[13px] h-[13px]" />
                  <span>View selected projects</span>
                </button>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="min-h-[42px] px-4 inline-flex items-center gap-2 bg-[#fbfaf6] text-[#0f2736] border-2 border-[#0f2736] text-[12.5px] ink-press"
                >
                  <UiIcon name="mail" className="w-[13px] h-[13px]" />
                  <span>Send an email</span>
                </a>
              </div>

              <div className="relative overflow-hidden bg-[#0f2736] aspect-[16/9] w-full flex flex-col items-start justify-end p-4 text-left">
                <Image
                  src="/images/portfolio/hero.webp"
                  alt="M. Dwihardik Kusuma Putra overlooking the sea"
                  fill
                  priority
                  unoptimized
                  className="object-cover object-[22%_center]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2736]/80 via-[#0f2736]/20 to-transparent" />
                <span className="relative z-10 text-[13px] font-medium text-[#f2ede0]">M. Dwihardik Kusuma Putra</span>
                <span className="relative z-10 text-[11px] text-[#f2ede0]/80">Jakarta, ID (WIB) &middot; ID / EN</span>
              </div>

              {/* Work Experience */}
              <div className="space-y-4 pt-3 border-t border-[#0f2736]/15">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-[#0f2736]/55">
                    <span className="inline-flex items-center gap-1.5">
                      <UiIcon name="briefcase" className="w-[12.5px] h-[12.5px] text-[#b85c44]" />
                      <span>Current Role</span>
                    </span>
                    <span>Jun 2026 - Present</span>
                  </div>
                  <p className="text-[15px] font-medium text-[#0f2736]">L1 Technical Support / Cloud Operations</p>
                  <p className="text-[12.5px] text-[#0f2736]/80">PT XLSMART Telecom Sejahtera Tbk</p>
                  <ul className="space-y-1 text-[12px] leading-[1.45] text-[#0f2736]/75 pt-1">
                    <li>&middot; Tencent Cloud &amp; TKE monitoring via TCOP and Grafana</li>
                    <li>&middot; HTTP 5xx RCA with APM traces and CLS SQL</li>
                    <li>&middot; P0 to P4 SLA audits (100 to 120 tickets/mo in SDMT TeleOWS)</li>
                    <li>&middot; L0 handover PIC coordinating escalations to Huawei</li>
                  </ul>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#0f2736]/12">
                  <div className="flex items-center justify-between text-[11px] text-[#0f2736]/55">
                    <span className="inline-flex items-center gap-1.5">
                      <UiIcon name="briefcase" className="w-[12.5px] h-[12.5px] text-[#1b435c]" />
                      <span>Previous Role</span>
                    </span>
                    <span>Apr 2025 - Jun 2026</span>
                  </div>
                  <p className="text-[14.5px] font-medium text-[#0f2736]">IT Staff &amp; Document Control</p>
                  <p className="text-[12.5px] text-[#0f2736]/80">PT Puri Ganesha Engineering</p>
                  <ul className="space-y-1 text-[12px] leading-[1.45] text-[#0f2736]/75 pt-1">
                    <li>&middot; TrueNAS Scale &amp; Nextcloud behind Cloudflare Zero Trust Tunnel</li>
                    <li>&middot; Automated ZFS snapshots and Ubuntu 24.04 internal web apps</li>
                    <li>&middot; MikroTik SNI QoS, VLAN isolation, and firewall hardening</li>
                    <li>&middot; ESP32 biometric key cabinet with Google Sheets logging</li>
                  </ul>
                </div>

                <div className="space-y-1 pt-3 border-t border-[#0f2736]/12">
                  <div className="flex items-center justify-between text-[11px] text-[#0f2736]/55">
                    <span className="inline-flex items-center gap-1.5">
                      <UiIcon name="cap" className="w-[13px] h-[13px] text-[#1b435c]" />
                      <span>Education</span>
                    </span>
                    <span>2020–2024</span>
                  </div>
                  <p className="text-[13px] font-medium text-[#0f2736]">
                    D4 Informatics Engineering &middot; Politeknik Negeri Malang
                  </p>
                  <p className="text-[12px] text-[#0f2736]/65">
                    Thesis: Deep Learning CBIR (Inception V3 CNN)
                  </p>
                </div>
              </div>

              {/* Mobile Full Tech Stack */}
              <div className="space-y-2 pt-3 border-t border-[#0f2736]/15">
                <p className="text-[11px] text-[#0f2736]/55">Full Tech Stack</p>
                <dl className="space-y-1.5 text-[11.5px] leading-[1.5]">
                  {FULL_TECH_STACK.map((row) => (
                    <div key={row.group} className="grid grid-cols-[64px_1fr] gap-2">
                      <dt className="text-[#b85c44] font-medium">{row.group}</dt>
                      <dd className="text-[#0f2736]/80">{row.items.join(" · ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Mobile Social Icons */}
              <div className="flex items-center justify-center gap-6 pt-3 border-t border-[#0f2736]/15 text-[#0f2736]/80">
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2">
                  <UiIcon name="linkedin" className="w-[18px] h-[18px]" />
                </a>
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2">
                  <UiIcon name="github" className="w-[18px] h-[18px]" />
                </a>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2">
                  <UiIcon name="whatsapp" className="w-[18px] h-[18px]" />
                </a>
                <a href={`mailto:${CONTACT.email}`} aria-label="Email" className="p-2">
                  <UiIcon name="mail" className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>
          )}

          {scene === 2 && (
            <div className="grid grid-cols-2 gap-3">
              {PROJECTS.map((project) => (
                <a
                  key={project.name}
                  href={project.href ?? "#"}
                  target={project.href ? "_blank" : undefined}
                  rel={project.href ? "noopener noreferrer" : undefined}
                  className="flex flex-col gap-1"
                >
                  <div className="relative aspect-[16/10] border-2 border-[#0f2736] overflow-hidden">
                    <Image src={project.image} alt={project.name} fill unoptimized className="object-cover object-top" />
                  </div>
                  <span className="text-[12px] font-medium truncate">{project.name}</span>
                </a>
              ))}
            </div>
          )}

          {scene === 3 && (
            <ul className="border-t border-[#0f2736]/20">
              {JOURNALS.map((j) => (
                <li key={j.num} className="py-3 border-b border-[#0f2736]/20 space-y-1">
                  <p className="text-[14px] font-medium">{j.num} · {j.title}</p>
                  <p className="text-[12px] text-[#0f2736]/65">{j.summary}</p>
                </li>
              ))}
            </ul>
          )}

          {scene === 4 && (
            <div className="grid grid-cols-2 gap-2">
              {ARCHIVE_PLATES.map((plate, index) => (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => setActivePlateIdx(index)}
                  className="relative aspect-[4/3] overflow-hidden bg-[#0f2736]/5"
                >
                  <Image src={plate.src} alt={plate.alt} fill unoptimized className="object-cover" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Mobile bottom isometric dock */}
        <div className="px-2 py-2 border-t border-[#0f2736]/20 grid grid-cols-4 gap-1 shrink-0 bg-[#fbfaf6]">
          {SECTIONS.map((item) => {
            const active = scene === item.idx;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => goTo(item.idx)}
                className={`py-1 flex flex-col items-center border ${
                  active ? "border-[#b85c44] bg-[#b85c44]/10" : "border-transparent"
                }`}
              >
                <IsometricSceneEmblem scene={item.idx} dark={false} compact />
                <span className="text-[9px] truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-screen Archive plate viewer */}
      {activePlateIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Archive photo ${ARCHIVE_PLATES[activePlateIdx].id} full screen view`}
          onClick={() => setActivePlateIdx(null)}
          className="fixed inset-0 z-50 bg-[#0f2736]/95 text-[#f2ede0] p-5 md:p-10 flex flex-col justify-between"
        >
          <div
            className="flex items-center justify-between text-[11px] font-normal uppercase tracking-[0.06em]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular-nums">
              {ARCHIVE_PLATES[activePlateIdx].id} / {String(ARCHIVE_PLATES.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setActivePlateIdx(null)}
              className="min-h-[44px] px-4 border border-[#f2ede0]/35 hover:bg-[#fbfaf6] hover:text-[#0f2736] transition-colors"
            >
              Close
            </button>
          </div>

          <div
            className="relative flex-1 w-full max-w-[1180px] mx-auto my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={ARCHIVE_PLATES[activePlateIdx].src}
              src={ARCHIVE_PLATES[activePlateIdx].src}
              alt={ARCHIVE_PLATES[activePlateIdx].alt}
              fill
              unoptimized
              className="object-contain"
            />
          </div>

          <div
            className="flex items-center justify-between text-[11px] font-normal uppercase tracking-[0.06em]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePlateIdx((p) => (p === null ? null : (p - 1 + ARCHIVE_PLATES.length) % ARCHIVE_PLATES.length))}
              className="min-h-[44px] px-4 border border-[#f2ede0]/25 hover:border-[#f2ede0] transition-colors"
            >
              &larr; Prev
            </button>
            <span className="hidden sm:inline opacity-55">
              Arrow keys &middot; Esc to close
            </span>
            <button
              type="button"
              onClick={() => setActivePlateIdx((p) => (p === null ? null : (p + 1) % ARCHIVE_PLATES.length))}
              className="min-h-[44px] px-4 border border-[#f2ede0]/25 hover:border-[#f2ede0] transition-colors"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Contact modal */}
      {contactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Dyko Putra"
          className="fixed inset-0 z-50 bg-[#0f2736]/75 flex items-center justify-center p-4"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="w-full max-w-[420px] bg-[#0f2736] border-2 border-[#f2ede0]/40 shadow-[6px_6px_0_#18384c] text-[#f2ede0] p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-[22px] font-normal tracking-[-0.03em]">Let&apos;s talk directly.</h2>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Close dialog"
                className="min-h-[44px] px-2 text-[13px] font-medium text-[#f2ede0]/70 hover:text-[#f2ede0]"
              >
                Close
              </button>
            </div>

            <p className="text-[14px] text-[#f2ede0]/75 leading-relaxed">
              Reach out for Cloud Operations, IT Infrastructure, or full-stack web engineering collaboration.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="w-full h-11 bg-[#fbfaf6] text-[#0f2736] border-2 border-[#f2ede0] text-[13px] flex items-center justify-center gap-2 ink-press-dark"
              >
                <span>{CONTACT.email}</span>
                <ArrowUpRight />
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 bg-[#0f2736] border-2 border-[#f2ede0] text-[#f2ede0] text-[13px] flex items-center justify-center gap-2 ink-press-dark"
              >
                <span>WhatsApp ({CONTACT.phone})</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
