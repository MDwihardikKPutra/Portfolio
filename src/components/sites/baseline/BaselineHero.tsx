"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ARCHIVE_PLATES,
  CONTACT,
  JOURNALS,
  PROCESS_STEPS,
  PROJECTS,
  SKILL_GROUPS,
  type SceneIndex,
} from "@/lib/portfolio-data";
import { IsometricVisual } from "./IsometricVisual";
import { IsometricSceneEmblem } from "./IsometricSceneEmblem";

const SECTIONS: {
  idx: SceneIndex;
  label: string;
  rightX: number;
  rightY: number;
}[] = [
  { idx: 0, label: "Home", rightX: 64, rightY: 46 },
  { idx: 1, label: "About", rightX: 52, rightY: 32 },
  { idx: 2, label: "Projects", rightX: 50, rightY: 22 },
  { idx: 3, label: "Log", rightX: 46, rightY: 24 },
  { idx: 4, label: "Archive", rightX: 30, rightY: 22 },
  { idx: 5, label: "Process", rightX: 38, rightY: 28 },
  { idx: 6, label: "Contact", rightX: 56, rightY: 42 },
];

const PANE_TRANSITION =
  "transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function paneLayer(active: boolean) {
  return `absolute inset-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-opacity duration-300 ease-out ${
    active ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
  }`;
}

function ProjectQuadGrid({ items }: { items: typeof PROJECTS }) {
  return (
    <div className="grid grid-cols-2 gap-3.5">
      {items.map((project) => {
        const card = (
          <div className="flex flex-col gap-1">
            <div className="relative w-full aspect-[16/10] overflow-hidden border-2 border-[#0f2736] bg-[#0f2736]/5 shadow-[3px_3px_0_#0f2736] transition-all duration-200 group-hover:translate-x-[2px] group-hover:translate-y-[2px] group-hover:shadow-[1px_1px_0_#0f2736]">
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                unoptimized
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-baseline justify-between gap-1 min-w-0">
              <span className="text-[12px] font-medium tracking-[-0.015em] text-[#0f2736] truncate group-hover:underline underline-offset-4">
                {project.name}
              </span>
              {project.href && (
                <ArrowUpRight className="w-2.5 h-2.5 shrink-0 text-[#0f2736]/60 group-hover:text-[#0f2736]" />
              )}
            </div>
            <span className="text-[10.5px] text-[#0f2736]/55 -mt-0.5 truncate">
              {project.tag}
            </span>
          </div>
        );
        return project.href ? (
          <a key={project.name} href={project.href} target="_blank" rel="noopener noreferrer" className="group block">
            {card}
          </a>
        ) : (
          <div key={project.name} className="group block">{card}</div>
        );
      })}
    </div>
  );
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

export function BaselineHero() {
  const [scene, setScene] = useState<SceneIndex>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeJournal, setActiveJournal] = useState(JOURNALS[0].num);
  const [activePlateIdx, setActivePlateIdx] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const archiveTrackRef = useRef<HTMLDivElement | null>(null);

  const goTo = useCallback((next: SceneIndex) => {
    setScene(next);
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activePlateIdx !== null) {
        if (e.key === "Escape") setActivePlateIdx(null);
        if (e.key === "ArrowRight") setActivePlateIdx((p) => (p === null ? null : (p + 1) % ARCHIVE_PLATES.length));
        if (e.key === "ArrowLeft") setActivePlateIdx((p) => (p === null ? null : (p - 1 + ARCHIVE_PLATES.length) % ARCHIVE_PLATES.length));
        return;
      }
      if (e.key === "Escape" && contactOpen) {
        setContactOpen(false);
        return;
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = Number(e.key);
        if (idx >= 1 && idx <= 7) {
          e.preventDefault();
          goTo((idx - 1) as SceneIndex);
        } else if (idx === 8) {
          e.preventDefault();
          setContactOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePlateIdx, contactOpen, goTo]);

  const currentSection = SECTIONS[scene];
  const activeLabel = currentSection.label.toLowerCase();
  const activeJournalItem = JOURNALS.find((j) => j.num === activeJournal) ?? JOURNALS[0];

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] overflow-hidden bg-[#f2ede0] text-[#0f2736] paper-grain">
      {/* Subtle terracotta progress accent */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[3px] z-50 bg-[#b85c44] transition-all duration-300 ease-out"
        style={{ width: `${((scene + 1) / SECTIONS.length) * 100}%` }}
      />

      {/* DESKTOP STUDIO: Single flush top bar + 100% STILL Left Box (PC + isometric switches together) + Right 2D gliding stage */}
      <div className="hidden md:flex flex-col w-full h-full overflow-hidden">
        {/* SINGLE FULL-WIDTH HEADER BAR — guarantees zero stepped horizontal border line */}
        <div className="w-full h-[56px] shrink-0 border-b border-[#0f2736]/20 flex">
          <div className="w-[40%] shrink-0 px-[24px] border-r border-[#0f2736]/20 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => goTo(0)}
              aria-label="Dyko Putra Home"
              className="text-[15px] font-normal leading-none tracking-[-0.03em] text-[#0f2736] hover:opacity-65 transition-opacity shrink-0"
            >
              Dyko Putra
            </button>
            <span className="text-[11px] text-[#0f2736]/60 truncate">
              Cloud Operations &amp; Web Engineer
            </span>
          </div>

          <header className="flex-1 min-w-0 px-[28px] flex items-center justify-between gap-4">
            <nav aria-label="Primary" className="flex items-center gap-x-4 lg:gap-x-5 text-[12px] lg:text-[13px]">
              {SECTIONS.map((item) => {
                const active = scene === item.idx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => goTo(item.idx)}
                    aria-current={active ? "page" : undefined}
                    className={`font-medium tracking-[-0.02em] whitespace-nowrap transition-opacity ${
                      active ? "opacity-100 underline underline-offset-4" : "opacity-55 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="h-[30px] px-3.5 inline-flex items-center bg-[#0f2736] text-[#f2ede0] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press shrink-0"
            >
              Let&apos;s Talk
            </button>
          </header>
        </div>

        {/* MAIN 2-COLUMN BODY */}
        <div className="flex-1 min-h-0 flex w-full overflow-hidden">
          {/* ================= LEFT 100% STILL SINGLE BOX: CRT + PC + 75% KEYBOARD + ISOMETRIC MACROPAD ================= */}
          <aside className="relative w-[40%] shrink-0 h-full border-r border-[#0f2736]/20 px-6 py-4 flex flex-col items-center justify-center gap-3 overflow-hidden">
            <div className="w-full max-w-[440px] xl:max-w-[490px]">
              <IsometricVisual
                active={activePlateIdx === null && !contactOpen}
                sectionLabel={scene === 0 ? "hello." : activeLabel}
                activeScene={scene}
                onSelectScene={goTo}
                talkOpen={contactOpen}
                onOpenTalk={() => setContactOpen(true)}
              />
            </div>

            <div className="w-full max-w-[440px] xl:max-w-[490px] flex items-center justify-between text-[11px] text-[#0f2736]/60 px-1">
              <span className="truncate tabular-nums">
                Jakarta, Indonesia &middot; Alt+1..8 &middot; 0{scene + 1}/07
              </span>
              <div className="flex items-center gap-3 shrink-0">
                <a href={`mailto:${CONTACT.email}`} className="hover:text-[#0f2736] inline-flex items-center gap-1">
                  <span>Email</span>
                  <ArrowUpRight />
                </a>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0f2736] inline-flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </aside>

          {/* ================= RIGHT 4-QUADRANT 2D GLIDING STAGE ================= */}
          <main className="relative flex-1 min-w-0 h-full flex flex-col overflow-hidden">
            {/* Crosshair '+' gliding smoothly at exact (rightX%, rightY%) intersection */}
            <svg
              aria-hidden="true"
              viewBox="0 0 17 17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              style={{ left: `${currentSection.rightX}%`, top: `${currentSection.rightY}%` }}
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30 w-[17px] h-[17px] text-[#0f2736]/65 ${PANE_TRANSITION}`}
            >
              <path d="M8.5 1.5v14M1.5 8.5h14" />
            </svg>

            {/* ================= TOP ROW (HEIGHT GLIDES) ================= */}
            <div
              style={{ height: `${currentSection.rightY}%` }}
              className={`relative w-full shrink-0 border-b border-[#0f2736]/20 flex overflow-hidden ${PANE_TRANSITION}`}
            >
              {/* TOP-LEFT QUADRANT (WIDTH GLIDES) */}
              <div
                style={{ width: `${currentSection.rightX}%` }}
                className={`relative h-full shrink-0 border-r border-[#0f2736]/20 overflow-hidden ${PANE_TRANSITION}`}
              >
                {/* TL 0: HOME */}
                <section aria-hidden={scene !== 0} className={`${paneLayer(scene === 0)} px-7 py-5 flex flex-col justify-between gap-3`}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => goTo(2)}
                      className="h-[34px] px-3.5 inline-flex items-center bg-[#0f2736] text-[#f2ede0] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press"
                    >
                      View selected projects
                    </button>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="h-[34px] px-3.5 inline-flex items-center gap-1.5 bg-[#f2ede0] text-[#0f2736] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press"
                    >
                      <span>Send an email</span>
                      <ArrowUpRight />
                    </a>
                  </div>

                  <div className="space-y-1.5">
                    <h1 className="text-[clamp(24px,2.5vw,38px)] font-normal leading-[0.98] tracking-[-0.035em] text-[#0f2736]/55">
                      Making things work,
                      <br />
                      <span className="text-[#0f2736]">then making them matter.</span>
                    </h1>
                    <p className="text-[12.5px] leading-[1.4] text-[#0f2736]/75 max-w-[44ch]">
                      Mokhamad Dwihardik Kusuma Putra (Dyko). Cloud Operations, IT Infrastructure, and Web Engineer in Jakarta.
                    </p>
                  </div>
                </section>

                {/* TL 1: ABOUT */}
                <section aria-hidden={scene !== 1} className={`${paneLayer(scene === 1)} px-7 py-5 flex items-center`}>
                  <h2 className="text-[clamp(20px,2.1vw,30px)] font-normal leading-[1.08] tracking-[-0.03em] text-[#0f2736]/55">
                    Keeping infrastructure steady,{" "}
                    <span className="text-[#0f2736]">and building the tools on top.</span>
                  </h2>
                </section>

                {/* TL 2: PROJECTS */}
                <section aria-hidden={scene !== 2} className={`${paneLayer(scene === 2)} px-7 py-4 flex items-center`}>
                  <h2 className="text-[clamp(20px,2vw,28px)] font-normal tracking-[-0.03em] text-[#0f2736]/55">
                    Selected work.{" "}
                    <span className="text-[#0f2736]">Web &amp; systems.</span>
                  </h2>
                </section>

                {/* TL 3: LOG */}
                <section aria-hidden={scene !== 3} className={`${paneLayer(scene === 3)} px-7 py-4 flex items-center`}>
                  <h2 className="text-[clamp(20px,2vw,28px)] font-normal tracking-[-0.03em] text-[#0f2736]/55">
                    Engineering log.{" "}
                    <span className="text-[#0f2736]">Field notes.</span>
                  </h2>
                </section>

                {/* TL 4: ARCHIVE */}
                <section aria-hidden={scene !== 4} className={`${paneLayer(scene === 4)} px-6 py-4 flex items-center`}>
                  <h2 className="text-[clamp(18px,1.8vw,24px)] font-normal tracking-[-0.03em] text-[#0f2736]/55">
                    Visual archive.
                  </h2>
                </section>

                {/* TL 5: PROCESS */}
                <section aria-hidden={scene !== 5} className={`${paneLayer(scene === 5)} px-7 py-4 flex items-center`}>
                  <h2 className="text-[clamp(20px,2.1vw,28px)] font-normal leading-[1.06] tracking-[-0.03em] text-[#0f2736]/55">
                    Three steps.
                  </h2>
                </section>

                {/* TL 6: CONTACT */}
                <section aria-hidden={scene !== 6} className={`${paneLayer(scene === 6)} px-7 py-6 flex items-center`}>
                  <h2 className="text-[clamp(22px,2.5vw,34px)] font-normal leading-[1.04] tracking-[-0.035em] text-[#0f2736]/55">
                    Making things work,{" "}
                    <span className="text-[#0f2736]">then making them matter.</span>
                  </h2>
                </section>
              </div>

              {/* TOP-RIGHT QUADRANT (FLEX-1) */}
              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                {/* TR 0: HOME */}
                <section aria-hidden={scene !== 0} className={`${paneLayer(scene === 0)} px-6 py-5 flex flex-col justify-between text-[12px]`}>
                  <div className="flex items-center justify-between text-[#0f2736]/60">
                    <span>Index</span>
                    <span className="tabular-nums">01 / 07</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[#0f2736] font-medium">Current Role</p>
                    <p className="text-[#0f2736]/75 leading-relaxed">
                      L1 Technical Support / Cloud Ops at PT XLSMART
                    </p>
                  </div>
                  <p className="text-[11px] text-[#0f2736]/60">
                    Type on the keyboard or pick an isometric object &larr;
                  </p>
                </section>

                {/* TR 1: ABOUT */}
                <section aria-hidden={scene !== 1} className={`${paneLayer(scene === 1)} px-6 py-4 flex items-center justify-between gap-4`}>
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] text-[#0f2736]/60">Education</p>
                    <p className="text-[13px] font-medium text-[#0f2736]">
                      D4 Informatics Engineering
                    </p>
                    <p className="text-[12px] text-[#0f2736]/70">
                      Politeknik Negeri Malang (2020–2024) · Deep Learning CBIR
                    </p>
                  </div>
                  <div className="relative w-[72px] xl:w-[82px] aspect-square shrink-0 overflow-hidden border-2 border-[#0f2736] bg-[#0f2736]/5 shadow-[3px_3px_0_#0f2736]">
                    <Image
                      src="/images/portfolio/profile.webp"
                      alt="Dyko Putra portrait"
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                </section>

                {/* TR 2: PROJECTS */}
                <section aria-hidden={scene !== 2} className={`${paneLayer(scene === 2)} px-6 py-4 flex items-center justify-between gap-3`}>
                  <p className="text-[12.5px] text-[#0f2736]/75">
                    8 shipped apps &amp; internal platforms
                  </p>
                  <span className="text-[11.5px] text-[#0f2736]/60 shrink-0 tabular-nums">
                    03 / 07
                  </span>
                </section>

                {/* TR 3: LOG */}
                <section aria-hidden={scene !== 3} className={`${paneLayer(scene === 3)} px-6 py-4 flex items-center justify-between gap-3`}>
                  <p className="text-[12.5px] text-[#0f2736]/75">
                    Click an entry below to inspect notes
                  </p>
                  <button
                    type="button"
                    onClick={() => goTo(4)}
                    className="text-[12px] font-medium text-[#0f2736] underline underline-offset-4 hover:opacity-70 shrink-0"
                  >
                    Visual Archive &rarr;
                  </button>
                </section>

                {/* TR 4: ARCHIVE */}
                <section aria-hidden={scene !== 4} className={`${paneLayer(scene === 4)} px-6 py-4 flex items-center justify-between gap-4`}>
                  <span className="text-[14px] text-[#0f2736]/75">
                    Eleven frames · Full color filmstrip
                  </span>
                  <div className="flex items-center gap-2 text-[12px] text-[#0f2736] shrink-0">
                    <button
                      type="button"
                      onClick={() => archiveTrackRef.current?.scrollBy({ left: -340, behavior: "smooth" })}
                      aria-label="Scroll archive left"
                      className="min-w-[34px] min-h-[34px] border-2 border-[#0f2736] bg-[#f2ede0] text-[#0f2736] ink-press"
                    >
                      &larr;
                    </button>
                    <button
                      type="button"
                      onClick={() => archiveTrackRef.current?.scrollBy({ left: 340, behavior: "smooth" })}
                      aria-label="Scroll archive right"
                      className="min-w-[34px] min-h-[34px] border-2 border-[#0f2736] bg-[#f2ede0] text-[#0f2736] ink-press"
                    >
                      &rarr;
                    </button>
                  </div>
                </section>

                {/* TR 5: PROCESS */}
                <section aria-hidden={scene !== 5} className={`${paneLayer(scene === 5)} px-6 py-4 flex items-center`}>
                  <p className="text-[clamp(18px,2vw,26px)] font-normal tracking-[-0.025em] text-[#0f2736]">
                    Clear from alert to handover.
                  </p>
                </section>

                {/* TR 6: CONTACT */}
                <section aria-hidden={scene !== 6} className={`${paneLayer(scene === 6)} px-6 py-6 flex flex-col justify-between gap-3`}>
                  <span className="text-[11px] text-[#0f2736]/60">Direct Email</span>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-block text-[clamp(16px,1.7vw,22px)] font-medium tracking-[-0.02em] text-[#0f2736] underline underline-offset-4 hover:opacity-75 break-all"
                  >
                    {CONTACT.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="self-start h-[32px] px-3.5 bg-[#b85c44] text-[#f2ede0] border-2 border-[#0f2736] text-[12px] ink-press"
                  >
                    Open Quick Contact
                  </button>
                </section>
              </div>
            </div>

            {/* ================= BOTTOM ROW (FLEX-1) ================= */}
            <div className="relative w-full flex-1 min-h-0 flex overflow-hidden">
              {/* BOTTOM-LEFT QUADRANT (WIDTH GLIDES IN SYNC WITH TOP-LEFT!) */}
              <div
                style={{ width: `${currentSection.rightX}%` }}
                className={`relative h-full shrink-0 border-r border-[#0f2736]/20 overflow-hidden ${PANE_TRANSITION}`}
              >
                {/* BL 0: HOME */}
                <button
                  type="button"
                  aria-hidden={scene !== 0}
                  onClick={() => goTo(1)}
                  className={`group ${paneLayer(scene === 0)} overflow-hidden bg-[#0f2736] flex flex-col items-start justify-end p-5 text-left`}
                >
                  <Image
                    src="/images/portfolio/hero.webp"
                    alt="M. Dwihardik Kusuma Putra overlooking the sea"
                    fill
                    priority
                    unoptimized
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f2736]/80 via-[#0f2736]/20 to-transparent" />
                  <span className="relative z-10 text-[13px] tracking-[-0.02em] text-[#f2ede0]">
                    M. Dwihardik Kusuma Putra
                  </span>
                  <span className="relative z-10 text-[11px] text-[#f2ede0]/80">
                    Enter About &rarr;
                  </span>
                </button>

                {/* BL 1: ABOUT */}
                <section aria-hidden={scene !== 1} className={`${paneLayer(scene === 1)} px-7 py-5 flex flex-col justify-between gap-4`}>
                  <div className="space-y-1.5">
                    <p className="text-[11px] text-[#0f2736]/60">Jun 2026 - Present</p>
                    <h3 className="text-[17px] font-normal tracking-[-0.02em] text-[#0f2736]">
                      L1 Technical Support / Cloud Operations
                    </h3>
                    <p className="text-[12.5px] text-[#0f2736]/80">PT XLSMART Telecom Sejahtera Tbk</p>
                    <p className="text-[13px] leading-[1.55] text-[#0f2736]/65">
                      Monitoring Tencent Cloud and TKE via TCOP and Grafana, HTTP 5xx RCA with APM traces and CLS SQL, P0 to P4 SLA audits (100 to 120 tickets/mo in SDMT TeleOWS), and L0 handover PIC to Huawei.
                    </p>
                  </div>

                  <div className="border-t border-[#0f2736]/20 pt-3.5 grid grid-cols-2 gap-3 text-[12px]">
                    {SKILL_GROUPS.slice(0, 2).map((group) => (
                      <div key={group.category} className="space-y-1">
                        <p className="text-[#0f2736]">{group.category}</p>
                        <p className="text-[#0f2736]/65 leading-[1.4]">{group.items}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* BL 2: PROJECTS (1-4) */}
                <section aria-hidden={scene !== 2} className={`${paneLayer(scene === 2)} px-5 py-4 flex flex-col justify-center`}>
                  <ProjectQuadGrid items={PROJECTS.slice(0, 4)} />
                </section>

                {/* BL 3: LOG LIST */}
                <section aria-hidden={scene !== 3} className={`${paneLayer(scene === 3)} px-6 py-4`}>
                  <ul>
                    {JOURNALS.map((journal) => {
                      const isActive = activeJournal === journal.num;
                      return (
                        <li key={journal.num} className="border-b border-[#0f2736]/20 last:border-b-0">
                          <button
                            type="button"
                            onClick={() => setActiveJournal(journal.num)}
                            className={`w-full py-3.5 px-2 flex flex-col gap-1 text-left transition-colors ${
                              isActive ? "bg-[#0f2736]/[0.06]" : "hover:bg-[#0f2736]/[0.03]"
                            }`}
                          >
                            <div className="flex items-center justify-between text-[11px] text-[#0f2736]/55 tabular-nums">
                              <span>{journal.num}</span>
                              <span>{journal.date}</span>
                            </div>
                            <span className={`text-[14px] tracking-[-0.02em] text-[#0f2736] ${isActive ? "font-medium" : "font-normal"}`}>
                              {journal.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* BL 4: ARCHIVE INDEX */}
                <section aria-hidden={scene !== 4} className={`${paneLayer(scene === 4)} px-5 py-5 flex flex-col justify-between gap-4`}>
                  <div className="space-y-2">
                    <p className="text-[11px] text-[#0f2736]/60">Frames 01–11</p>
                    <p className="text-[12.5px] leading-relaxed text-[#0f2736]/75">
                      Click any frame on the right to inspect fullscreen, or jump directly:
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {ARCHIVE_PLATES.map((plate, index) => (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => setActivePlateIdx(index)}
                        className="py-1.5 border border-[#0f2736]/25 text-[11px] tabular-nums hover:border-[#0f2736] hover:bg-[#0f2736] hover:text-[#f2ede0] transition-colors"
                      >
                        {plate.id}
                      </button>
                    ))}
                  </div>
                </section>

                {/* BL 5: PROCESS NOTES */}
                <section aria-hidden={scene !== 5} className={`${paneLayer(scene === 5)} px-6 py-5 flex flex-col justify-between gap-4`}>
                  <div className="space-y-3 text-[13px] text-[#0f2736]/75 leading-relaxed">
                    <p className="text-[11px] text-[#0f2736]/60">Methodology</p>
                    <p>
                      Every incident moves from signal correlation to permanent prevention without guesswork.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => goTo(6)}
                    className="self-start h-[34px] px-4 border-2 border-[#0f2736] bg-[#f2ede0] text-[12px] text-[#0f2736] ink-press"
                  >
                    Proceed to Contact &rarr;
                  </button>
                </section>

                {/* BL 6: CONTACT SOCIALS & LOCATION */}
                <section aria-hidden={scene !== 6} className={`${paneLayer(scene === 6)} px-7 py-6 flex flex-col justify-between gap-4`}>
                  <div className="grid grid-cols-2 gap-6 text-[13px]">
                    <div className="space-y-2">
                      <p className="text-[#0f2736]/60 font-medium">socials</p>
                      <ul className="space-y-1.5 text-[#0f2736]">
                        <li>
                          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                            LinkedIn
                          </a>
                        </li>
                        <li>
                          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                            GitHub
                          </a>
                        </li>
                        <li>
                          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                            WhatsApp
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[#0f2736]/60 font-medium">location</p>
                      <p className="text-[#0f2736]/90 leading-relaxed">
                        Jakarta, Indonesia
                        <br />
                        {CONTACT.phone}
                      </p>
                    </div>
                  </div>
                  <p className="text-[12px] text-[#0f2736]/55">
                    &copy; 2026 Mokhamad Dwihardik Kusuma Putra
                  </p>
                </section>
              </div>

              {/* BOTTOM-RIGHT QUADRANT (FLEX-1) */}
              <div className="relative flex-1 min-w-0 h-full overflow-hidden">
                {/* BR 0: HOME */}
                <section aria-hidden={scene !== 0} className={`${paneLayer(scene === 0)} px-6 py-5 flex flex-col justify-between gap-4`}>
                  <div className="space-y-2 text-[12.5px]">
                    <p className="text-[#0f2736]/60">Core Stack</p>
                    <ul className="space-y-1.5 text-[#0f2736]">
                      <li>Tencent Cloud &amp; TKE</li>
                      <li>Next.js · React · Laravel</li>
                      <li>MikroTik · TrueNAS · Linux</li>
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    className="self-start text-[12px] font-medium text-[#0f2736] underline underline-offset-4 hover:opacity-70"
                  >
                    Explore About &rarr;
                  </button>
                </section>

                {/* BR 1: ABOUT */}
                <section aria-hidden={scene !== 1} className={`${paneLayer(scene === 1)} px-6 py-5 flex flex-col justify-between gap-4`}>
                  <div className="space-y-1.5">
                    <p className="text-[11px] text-[#0f2736]/60">Apr 2025 - Jun 2026</p>
                    <h3 className="text-[17px] font-normal tracking-[-0.02em] text-[#0f2736]">
                      IT Staff &amp; Document Control
                    </h3>
                    <p className="text-[12.5px] text-[#0f2736]/80">PT Puri Ganesha Engineering</p>
                    <p className="text-[13px] leading-[1.55] text-[#0f2736]/65">
                      TrueNAS Scale and Nextcloud behind Cloudflare Zero Trust Tunnel with automated ZFS snapshots, Ubuntu 24.04 internal web apps, MikroTik SNI QoS and VLAN isolation, and ESP32 biometric key hub.
                    </p>
                  </div>

                  <div className="border-t border-[#0f2736]/20 pt-3.5 grid grid-cols-2 gap-3 text-[12px]">
                    {SKILL_GROUPS.slice(2, 4).map((group) => (
                      <div key={group.category} className="space-y-1">
                        <p className="text-[#0f2736]">{group.category}</p>
                        <p className="text-[#0f2736]/65 leading-[1.4]">{group.items}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* BR 2: PROJECTS (5-8) */}
                <section aria-hidden={scene !== 2} className={`${paneLayer(scene === 2)} px-5 py-4 flex flex-col justify-center`}>
                  <ProjectQuadGrid items={PROJECTS.slice(4, 8)} />
                </section>

                {/* BR 3: LOG ACTIVE READER */}
                <section aria-hidden={scene !== 3} className={`${paneLayer(scene === 3)} px-6 py-5 flex flex-col justify-between gap-4`}>
                  <div className="space-y-3">
                    <div className="relative w-full aspect-[16/9] overflow-hidden border-2 border-[#0f2736] bg-[#0f2736]/5 shadow-[4px_4px_0_#0f2736]">
                      <Image
                        src={activeJournalItem.image}
                        alt={activeJournalItem.title}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#0f2736]/60 tabular-nums">
                      <span>{activeJournalItem.num} · {activeJournalItem.date}</span>
                      <span>{activeJournalItem.readTime}</span>
                    </div>
                    <h3 className="text-[18px] font-normal tracking-[-0.02em] text-[#0f2736]">
                      {activeJournalItem.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#0f2736]/75">
                      {activeJournalItem.summary}
                    </p>
                  </div>
                </section>

                {/* BR 4: ARCHIVE FILMSTRIP */}
                <section aria-hidden={scene !== 4} className={`${paneLayer(scene === 4)} flex items-stretch`}>
                  <div
                    ref={archiveTrackRef}
                    className="w-full h-full overflow-x-auto overflow-y-hidden flex items-end gap-[8px] px-0 pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {ARCHIVE_PLATES.map((plate, index) => (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => setActivePlateIdx(index)}
                        aria-label={`Open archive photo ${plate.id} full screen`}
                        className="group relative shrink-0 block h-full w-[30vw] lg:w-[21vw] overflow-hidden bg-[#0f2736]/5 text-left"
                      >
                        <Image
                          src={plate.src}
                          alt={plate.alt}
                          fill
                          unoptimized
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                      </button>
                    ))}
                  </div>
                </section>

                {/* BR 5: PROCESS STEPS */}
                <section aria-hidden={scene !== 5} className={`${paneLayer(scene === 5)} px-6 py-4 flex flex-col justify-center`}>
                  <div>
                    {PROCESS_STEPS.map((step, i) => (
                      <div
                        key={step.num}
                        className="grid grid-cols-12 gap-y-1.5 gap-x-4 py-4 border-b border-[#0f2736]/20 last:border-b-0 items-baseline"
                      >
                        <div className="col-span-2">
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 border-2 border-[#0f2736] text-[11px] shadow-[2px_2px_0_#0f2736] tabular-nums ${
                              i === 0
                                ? "bg-[#b85c44] text-[#f2ede0]"
                                : "bg-[#f2ede0] text-[#0f2736]"
                            }`}
                          >
                            {step.num}
                          </span>
                        </div>
                        <h3 className="col-span-10 text-[16px] font-normal tracking-[-0.02em] text-[#0f2736]">
                          {step.title}
                        </h3>
                        <p className="col-span-10 col-start-3 text-[12.5px] leading-[1.5] text-[#0f2736]/70">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* BR 6: CONTACT FOCUS & BACK TOP */}
                <section aria-hidden={scene !== 6} className={`${paneLayer(scene === 6)} px-6 py-6 flex flex-col justify-between gap-4`}>
                  <div className="space-y-2 text-[13px]">
                    <p className="text-[#0f2736]/60 font-medium">focus</p>
                    <p className="text-[#0f2736]/90 leading-relaxed">
                      Tencent Cloud &amp; TKE
                      <br />
                      Linux · MikroTik · Web Apps
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => goTo(0)}
                    className="self-start text-[12px] text-[#0f2736] font-medium hover:opacity-70"
                  >
                    Back to Home &uarr;
                  </button>
                </section>
              </div>
            </div>
          </main>
        </div>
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
            className="fixed inset-x-0 top-[68px] z-40 px-4 py-4 border-y bg-[#f2ede0] border-[#0f2736]/25 flex flex-col gap-1"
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
            <div className="space-y-5">
              <h1 className="text-[32px] font-normal leading-[0.96] tracking-[-0.03em] text-[#0f2736]/55">
                Making things work,{" "}
                <span className="text-[#0f2736]">then making them matter.</span>
              </h1>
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
              <button
                type="button"
                onClick={() => goTo(1)}
                className="relative overflow-hidden bg-[#0f2736] aspect-[16/9] w-full flex flex-col items-start justify-end p-4 text-left"
              >
                <Image
                  src="/images/portfolio/hero.webp"
                  alt="M. Dwihardik Kusuma Putra overlooking the sea"
                  fill
                  priority
                  unoptimized
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2736]/80 via-[#0f2736]/20 to-transparent" />
                <span className="relative z-10 text-[13px] text-[#f2ede0]">M. Dwihardik Kusuma Putra</span>
              </button>
            </div>
          )}

          {scene === 1 && (
            <div className="space-y-4">
              <h2 className="text-[24px] leading-[1.08] tracking-[-0.03em] text-[#0f2736]/55">
                Keeping infrastructure steady,{" "}
                <span className="text-[#0f2736]">and building the tools on top.</span>
              </h2>
              <div className="space-y-3 text-[13.5px] leading-relaxed text-[#0f2736]/75">
                <p><span className="font-medium text-[#0f2736]">PT XLSMART Telecom Sejahtera Tbk</span> (Jun 2026–Present) — L1 Technical Support / Cloud Operations</p>
                <p><span className="font-medium text-[#0f2736]">PT Puri Ganesha Engineering</span> (Apr 2025–Jun 2026) — IT Staff &amp; Document Control</p>
                <p>D4 Informatics Engineering, Politeknik Negeri Malang (2020–2024)</p>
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

          {scene === 5 && (
            <div className="space-y-4">
              {PROCESS_STEPS.map((s) => (
                <div key={s.num} className="border-b border-[#0f2736]/20 pb-3 space-y-1">
                  <span className="text-[11px] text-[#b85c44]">{s.num}</span>
                  <h3 className="text-[16px]">{s.title}</h3>
                  <p className="text-[13px] text-[#0f2736]/70">{s.detail}</p>
                </div>
              ))}
            </div>
          )}

          {scene === 6 && (
            <div className="space-y-4">
              <a href={`mailto:${CONTACT.email}`} className="text-[18px] underline underline-offset-4 break-all">
                {CONTACT.email}
              </a>
              <p className="text-[13px] text-[#0f2736]/75">{CONTACT.phone} · Jakarta, Indonesia</p>
            </div>
          )}
        </div>

        {/* Mobile bottom isometric dock */}
        <div className="px-2 py-2 border-t border-[#0f2736]/20 grid grid-cols-7 gap-1 shrink-0 bg-[#f2ede0]">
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
              className="min-h-[44px] px-4 border border-[#f2ede0]/35 hover:bg-[#f2ede0] hover:text-[#0f2736] transition-colors"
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
                className="w-full h-11 bg-[#f2ede0] text-[#0f2736] border-2 border-[#f2ede0] text-[13px] flex items-center justify-center gap-2 ink-press-dark"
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
