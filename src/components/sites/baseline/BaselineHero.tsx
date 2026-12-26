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
  leftPct: number;
  rightPct: number;
  topPct: number;
  bottomPct: number;
  fullHoriz: boolean;
  vertBottomPct: number;
  leftSplitPct: number | null;
  rightSplitPct: number | null;
}[] = [
  { idx: 0, label: "Home", leftPct: 32, rightPct: 68, topPct: 14, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: 54, rightSplitPct: 30 },
  { idx: 1, label: "About", leftPct: 32, rightPct: 68, topPct: 20, bottomPct: 79, fullHoriz: true, vertBottomPct: 100, leftSplitPct: null, rightSplitPct: null },
  { idx: 2, label: "Projects", leftPct: 32, rightPct: 68, topPct: 14, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: null, rightSplitPct: null },
  { idx: 3, label: "Log", leftPct: 32, rightPct: 68, topPct: 18, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: 20, rightSplitPct: null },
  { idx: 4, label: "Archive", leftPct: 31, rightPct: 69, topPct: 18, bottomPct: 79, fullHoriz: true, vertBottomPct: 79, leftSplitPct: null, rightSplitPct: null },
  { idx: 5, label: "Process", leftPct: 32, rightPct: 68, topPct: 14, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: 50, rightSplitPct: 74 },
  { idx: 6, label: "Contact", leftPct: 32, rightPct: 68, topPct: 14, bottomPct: 86, fullHoriz: false, vertBottomPct: 100, leftSplitPct: 50, rightSplitPct: 50 },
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

      {/* DESKTOP STUDIO: Centered still computer surrounded by varied Left/Right/Top/Bottom data cards */}
      <div className="hidden md:flex flex-col w-full h-full overflow-hidden">
        {/* TOP FULL-WIDTH HEADER BAR */}
        <header className="w-full h-[52px] px-6 shrink-0 border-b border-[#0f2736]/20 flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3 min-w-0">
            <button
              type="button"
              onClick={() => goTo(0)}
              aria-label="Dyko Putra Home"
              className="text-[15px] font-normal leading-none tracking-[-0.03em] text-[#0f2736] hover:opacity-65 transition-opacity shrink-0"
            >
              Dyko Putra
            </button>
            <span className="hidden lg:inline text-[11px] text-[#0f2736]/55 truncate">
              Cloud Operations &amp; Web Engineer
            </span>
          </div>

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

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden xl:inline text-[11px] text-[#0f2736]/55 tabular-nums">
              0{scene + 1} / 07
            </span>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="h-[30px] px-3.5 inline-flex items-center bg-[#0f2736] text-[#f2ede0] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press"
            >
              Let&apos;s Talk
            </button>
          </div>
        </header>

        {/* CENTERED COMPUTER CANVAS WITH SURROUNDING SCATTERED ZONES */}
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

          {/* Top & Bottom horizontal lines (span full width only when all 3 columns share that split) */}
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

          {/* Per-wing gliding horizontal dividers (never cut across adjacent boxes) */}
          {currentSection.leftSplitPct !== null && (
            <div
              aria-hidden="true"
              style={{ top: `${currentSection.leftSplitPct}%`, width: `${currentSection.leftPct}%` }}
              className={`pointer-events-none absolute left-0 h-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION}`}
            />
          )}
          {currentSection.rightSplitPct !== null && (
            <div
              aria-hidden="true"
              style={{
                top: `${currentSection.rightSplitPct}%`,
                left: `${currentSection.rightPct}%`,
                right: 0,
              }}
              className={`pointer-events-none absolute h-px bg-[#0f2736]/15 z-10 ${GUIDE_TRANSITION}`}
            />
          )}

          {/* Crosshair '+' markers at real line intersections */}
          {[
            { x: currentSection.leftPct, y: currentSection.topPct },
            { x: currentSection.rightPct, y: currentSection.topPct },
            { x: currentSection.leftPct, y: currentSection.bottomPct },
            { x: currentSection.rightPct, y: currentSection.bottomPct },
            ...(currentSection.leftSplitPct !== null
              ? [{ x: currentSection.leftPct, y: currentSection.leftSplitPct }]
              : []),
            ...(currentSection.rightSplitPct !== null
              ? [{ x: currentSection.rightPct, y: currentSection.rightSplitPct }]
              : []),
          ].map((pt, i) => (
            <svg
              key={i}
              aria-hidden="true"
              viewBox="0 0 15 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 w-[15px] h-[15px] text-[#0f2736]/55 ${GUIDE_TRANSITION}`}
            >
              <path d="M7.5 1.5v12M1.5 7.5h12" />
            </svg>
          ))}

          {/* ================= CENTER STILL COMPUTER HUB (NEVER MOVES) ================= */}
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
              <div className="flex items-center justify-center gap-4 text-[10.5px] text-[#0f2736]/55">
                <span className="tabular-nums">Jakarta, Indonesia &middot; Alt+1..8</span>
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
          </div>

          {/* ================= VIEW 0: HOME (Diagonal Top-Left + Bottom-Left + Top-Right + Bottom-Right Photo) ================= */}
          <div aria-hidden={scene !== 0} className="contents">
            {/* Top-Left: Headline & Bio */}
            <section className={`${slotClass(scene === 0)} left-0 top-0 w-[32%] h-[54%] px-7 py-6 flex flex-col justify-between`}>
              <span className="text-[11px] text-[#0f2736]/55 tabular-nums">01 / 07 &middot; Overview</span>
              <div className="space-y-2.5">
                <h1 className="text-[clamp(24px,2.4vw,36px)] font-normal leading-[0.98] tracking-[-0.035em] text-[#0f2736]/55">
                  Making things work,
                  <br />
                  <span className="text-[#0f2736]">then making them matter.</span>
                </h1>
                <p className="text-[12.5px] leading-[1.45] text-[#0f2736]/75 max-w-[36ch]">
                  Mokhamad Dwihardik Kusuma Putra (Dyko). Cloud Operations, IT Infrastructure, and Web Engineer in Jakarta.
                </p>
              </div>
            </section>

            {/* Bottom-Left: CTAs */}
            <section className={`${slotClass(scene === 0)} left-0 top-[54%] w-[32%] h-[46%] px-7 py-6 flex flex-col justify-between`}>
              <div className="space-y-2 text-[12.5px]">
                <p className="text-[#0f2736]/55">Core Stack</p>
                <p className="text-[#0f2736]/85 leading-relaxed">
                  Tencent Cloud &amp; TKE &middot; Next.js &amp; Laravel &middot; MikroTik &amp; Linux
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => goTo(2)}
                  className="h-[36px] px-4 inline-flex items-center bg-[#0f2736] text-[#f2ede0] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press"
                >
                  View selected projects
                </button>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="h-[36px] px-4 inline-flex items-center gap-1.5 bg-[#f2ede0] text-[#0f2736] border-2 border-[#0f2736] text-[12px] tracking-[-0.02em] ink-press"
                >
                  <span>Send an email</span>
                  <ArrowUpRight />
                </a>
              </div>
            </section>

            {/* Top-Center Hint */}
            <div className={`${slotClass(scene === 0)} left-[32%] top-0 w-[36%] h-[14%] px-4 flex items-center justify-center text-[11px] text-[#0f2736]/55`}>
              Click a key on the macropad or type on the keyboard
            </div>

            {/* Top-Right: Current Role */}
            <section className={`${slotClass(scene === 0)} right-0 top-0 w-[32%] h-[30%] px-7 py-5 flex flex-col justify-between`}>
              <span className="text-[11px] text-[#0f2736]/55">Current Role</span>
              <div className="space-y-1">
                <p className="text-[15px] font-medium tracking-[-0.02em] text-[#0f2736]">
                  L1 Technical Support / Cloud Ops
                </p>
                <p className="text-[12.5px] text-[#0f2736]/70">
                  PT XLSMART Telecom Sejahtera Tbk
                </p>
              </div>
            </section>

            {/* Bottom-Right: Full-Bleed Sea Photo */}
            <button
              type="button"
              onClick={() => goTo(1)}
              className={`group ${slotClass(scene === 0)} right-0 top-[30%] w-[32%] h-[70%] overflow-hidden bg-[#0f2736] flex flex-col items-start justify-end p-6 text-left`}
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
              <span className="relative z-10 text-[13.5px] tracking-[-0.02em] text-[#f2ede0]">
                M. Dwihardik Kusuma Putra
              </span>
              <span className="relative z-10 text-[11px] text-[#f2ede0]/80">
                Enter About &rarr;
              </span>
            </button>
          </div>

          {/* ================= VIEW 1: ABOUT (Top 20% | Mid 59% | Bottom 21%) ================= */}
          <div aria-hidden={scene !== 1} className="contents">
            {/* Top-Left: Headline */}
            <section className={`${slotClass(scene === 1)} left-0 top-0 w-[32%] h-[20%] px-7 py-3 flex items-center`}>
              <h2 className="text-[clamp(18px,1.8vw,24px)] font-normal leading-[1.08] tracking-[-0.03em] text-[#0f2736]/55">
                Keeping infrastructure steady,{" "}
                <span className="text-[#0f2736]">and building the tools on top.</span>
              </h2>
            </section>

            {/* Top-Center: Education */}
            <section className={`${slotClass(scene === 1)} left-[32%] top-0 w-[36%] h-[20%] px-5 py-3 flex flex-col items-center justify-center text-center`}>
              <span className="text-[10.5px] text-[#0f2736]/55">Education</span>
              <p className="text-[12.5px] font-medium text-[#0f2736] mt-0.5">
                D4 Informatics Engineering &middot; Polinema (2020–2024)
              </p>
              <p className="text-[11px] text-[#0f2736]/65">
                Thesis: Deep Learning CBIR (Inception V3 CNN)
              </p>
            </section>

            {/* Top-Right: Portrait */}
            <section className={`${slotClass(scene === 1)} right-0 top-0 w-[32%] h-[20%] px-7 py-2.5 flex items-center justify-between gap-4`}>
              <div className="space-y-0.5">
                <p className="text-[10.5px] text-[#0f2736]/55">02 / 07 &middot; About</p>
                <p className="text-[13px] text-[#0f2736]">Dyko Putra</p>
                <p className="text-[11px] text-[#0f2736]/65">Jakarta, Indonesia</p>
              </div>
              <div className="relative w-[64px] xl:w-[74px] aspect-square shrink-0 overflow-hidden border-2 border-[#0f2736] bg-[#0f2736]/5 shadow-[3px_3px_0_#0f2736]">
                <Image
                  src="/images/portfolio/profile.webp"
                  alt="Dyko Putra portrait"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            </section>

            {/* Mid-Left: Experience 1 */}
            <section className={`${slotClass(scene === 1)} left-0 top-[20%] w-[32%] h-[59%] px-7 py-5 flex flex-col justify-center gap-2`}>
              <p className="text-[11px] text-[#0f2736]/60">Jun 2026 - Present</p>
              <h3 className="text-[17px] font-normal tracking-[-0.02em] text-[#0f2736]">
                L1 Technical Support / Cloud Operations
              </h3>
              <p className="text-[12.5px] text-[#0f2736]/80">PT XLSMART Telecom Sejahtera Tbk</p>
              <p className="text-[12.5px] leading-[1.55] text-[#0f2736]/65">
                Monitoring Tencent Cloud and TKE via TCOP and Grafana, HTTP 5xx RCA with APM traces and CLS SQL, P0 to P4 SLA audits (100 to 120 tickets/mo in SDMT TeleOWS), and L0 handover PIC to Huawei.
              </p>
            </section>

            {/* Mid-Right: Experience 2 */}
            <section className={`${slotClass(scene === 1)} right-0 top-[20%] w-[32%] h-[59%] px-7 py-5 flex flex-col justify-center gap-2`}>
              <p className="text-[11px] text-[#0f2736]/60">Apr 2025 - Jun 2026</p>
              <h3 className="text-[17px] font-normal tracking-[-0.02em] text-[#0f2736]">
                IT Staff &amp; Document Control
              </h3>
              <p className="text-[12.5px] text-[#0f2736]/80">PT Puri Ganesha Engineering</p>
              <p className="text-[12.5px] leading-[1.55] text-[#0f2736]/65">
                TrueNAS Scale and Nextcloud behind Cloudflare Zero Trust Tunnel with automated ZFS snapshots, Ubuntu 24.04 internal web apps, MikroTik SNI QoS and VLAN isolation, and ESP32 biometric key hub.
              </p>
            </section>

            {/* Bottom-Left: Skills 1-2 */}
            <section className={`${slotClass(scene === 1)} left-0 top-[79%] w-[32%] h-[21%] px-7 py-3 grid grid-cols-2 gap-4 items-center text-[11.5px]`}>
              {SKILL_GROUPS.slice(0, 2).map((group) => (
                <div key={group.category} className="space-y-1">
                  <p className="text-[#0f2736] font-medium">{group.category}</p>
                  <p className="text-[#0f2736]/65 leading-[1.35]">{group.items}</p>
                </div>
              ))}
            </section>

            {/* Bottom-Right: Skills 3-4 */}
            <section className={`${slotClass(scene === 1)} right-0 top-[79%] w-[32%] h-[21%] px-7 py-3 grid grid-cols-2 gap-4 items-center text-[11.5px]`}>
              {SKILL_GROUPS.slice(2, 4).map((group) => (
                <div key={group.category} className="space-y-1">
                  <p className="text-[#0f2736] font-medium">{group.category}</p>
                  <p className="text-[#0f2736]/65 leading-[1.35]">{group.items}</p>
                </div>
              ))}
            </section>
          </div>

          {/* ================= VIEW 2: PROJECTS (4 Left + 4 Right + Top-Center Title + Bottom-Center Info) ================= */}
          <div aria-hidden={scene !== 2} className="contents">
            <section className={`${slotClass(scene === 2)} left-[32%] top-0 w-[36%] h-[14%] px-4 flex flex-col items-center justify-center text-center`}>
              <h2 className="text-[clamp(18px,1.7vw,24px)] font-normal tracking-[-0.03em] text-[#0f2736]/55">
                Selected work. <span className="text-[#0f2736]">Web &amp; systems.</span>
              </h2>
            </section>

            <section className={`${slotClass(scene === 2)} left-0 top-0 w-[32%] h-full px-5 py-5 flex flex-col justify-center`}>
              <ProjectQuadGrid items={PROJECTS.slice(0, 4)} />
            </section>

            <section className={`${slotClass(scene === 2)} right-0 top-0 w-[32%] h-full px-5 py-5 flex flex-col justify-center`}>
              <ProjectQuadGrid items={PROJECTS.slice(4, 8)} />
            </section>

            <section className={`${slotClass(scene === 2)} left-[32%] bottom-0 w-[36%] h-[14%] px-4 flex items-center justify-center text-[11px] text-[#0f2736]/60 text-center`}>
              03 / 07 &middot; Click any card with an arrow to open live site
            </section>
          </div>

          {/* ================= VIEW 3: LOG (Top-Left Heading 20% + List 20..100% + Right Active Reader) ================= */}
          <div aria-hidden={scene !== 3} className="contents">
            <section className={`${slotClass(scene === 3)} left-[32%] top-0 w-[36%] h-[18%] px-4 flex items-center justify-between text-[11.5px]`}>
              <span className="text-[#0f2736]/60">04 / 07 &middot; Engineering log</span>
              <button
                type="button"
                onClick={() => goTo(4)}
                className="font-medium text-[#0f2736] underline underline-offset-4 hover:opacity-70"
              >
                Open Visual Archive &rarr;
              </button>
            </section>

            <section className={`${slotClass(scene === 3)} left-0 top-0 w-[32%] h-[20%] px-6 py-4 flex items-center`}>
              <h2 className="text-[clamp(20px,2vw,28px)] font-normal leading-[1.05] tracking-[-0.03em] text-[#0f2736]/55">
                Engineering log. <span className="text-[#0f2736]">Field write-ups.</span>
              </h2>
            </section>

            <section className={`${slotClass(scene === 3)} left-0 top-[20%] w-[32%] h-[80%] px-6 py-5 pb-10 flex flex-col justify-center`}>
              <ul className="border-t border-[#0f2736]/20">
                {JOURNALS.map((journal) => {
                  const isActive = activeJournal === journal.num;
                  return (
                    <li key={journal.num} className="border-b border-[#0f2736]/20">
                      <button
                        type="button"
                        onClick={() => setActiveJournal(journal.num)}
                        className={`w-full py-3.5 px-2.5 flex flex-col gap-1 text-left transition-colors ${
                          isActive ? "bg-[#0f2736]/[0.07]" : "hover:bg-[#0f2736]/[0.03]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10.5px] text-[#0f2736]/55 tabular-nums">
                          <span>{journal.num}</span>
                          <span>{journal.date}</span>
                        </div>
                        <span className={`text-[13.5px] tracking-[-0.02em] text-[#0f2736] ${isActive ? "font-medium" : "font-normal"}`}>
                          {journal.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className={`${slotClass(scene === 3)} right-0 top-[8%] w-[32%] h-[84%] px-7 py-5 flex flex-col justify-center gap-3.5`}>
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
                <span>{activeJournalItem.num} &middot; {activeJournalItem.date}</span>
                <span>{activeJournalItem.readTime}</span>
              </div>
              <h3 className="text-[18px] font-normal tracking-[-0.02em] text-[#0f2736]">
                {activeJournalItem.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#0f2736]/75">
                {activeJournalItem.summary}
              </p>
            </section>
          </div>

          {/* ================= VIEW 4: ARCHIVE (Top Controls + Left & Right Featured Plates + Bottom Filmstrip) ================= */}
          <div aria-hidden={scene !== 4} className="contents">
            <section className={`${slotClass(scene === 4)} left-0 top-0 w-[31%] h-[18%] px-6 py-3 flex flex-col justify-center`}>
              <h2 className="text-[clamp(18px,1.9vw,26px)] font-normal tracking-[-0.03em] text-[#0f2736]/55">
                Visual archive. <span className="text-[#0f2736]">Eleven frames.</span>
              </h2>
            </section>

            <section className={`${slotClass(scene === 4)} left-[31%] top-0 w-[38%] h-[18%] px-4 flex items-center justify-center gap-3`}>
              <button
                type="button"
                onClick={() => archiveTrackRef.current?.scrollBy({ left: -340, behavior: "smooth" })}
                aria-label="Scroll archive left"
                className="min-w-[34px] min-h-[34px] border-2 border-[#0f2736] bg-[#f2ede0] text-[#0f2736] ink-press text-[12px]"
              >
                &larr;
              </button>
              <span className="text-[11px] text-[#0f2736]/65">Click any frame for fullscreen</span>
              <button
                type="button"
                onClick={() => archiveTrackRef.current?.scrollBy({ left: 340, behavior: "smooth" })}
                aria-label="Scroll archive right"
                className="min-w-[34px] min-h-[34px] border-2 border-[#0f2736] bg-[#f2ede0] text-[#0f2736] ink-press text-[12px]"
              >
                &rarr;
              </button>
            </section>

            <section className={`${slotClass(scene === 4)} right-0 top-0 w-[31%] h-[18%] px-6 py-3 flex items-center justify-end gap-1.5 flex-wrap`}>
              {ARCHIVE_PLATES.map((plate, index) => (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => setActivePlateIdx(index)}
                  className="px-2 py-1 border border-[#0f2736]/25 text-[10.5px] tabular-nums hover:border-[#0f2736] hover:bg-[#0f2736] hover:text-[#f2ede0] transition-colors"
                >
                  {plate.id}
                </button>
              ))}
            </section>

            {/* Left Featured Photo — full-bleed inside left box (0..31%, 18..79%) */}
            <button
              type="button"
              onClick={() => setActivePlateIdx(0)}
              aria-label="Open featured archive photo 01"
              className={`group ${slotClass(scene === 4)} left-0 top-[18%] bottom-[21%] w-[31%] overflow-hidden bg-[#0f2736]/5 p-0 border-0`}
            >
              <Image
                src={ARCHIVE_PLATES[0].src}
                alt={ARCHIVE_PLATES[0].alt}
                fill
                unoptimized
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>

            {/* Right Featured Photo — full-bleed inside right box (69..100%, 18..79%) */}
            <button
              type="button"
              onClick={() => setActivePlateIdx(4)}
              aria-label="Open featured archive photo 05"
              className={`group ${slotClass(scene === 4)} right-0 top-[18%] bottom-[21%] w-[31%] overflow-hidden bg-[#0f2736]/5 p-0 border-0`}
            >
              <Image
                src={ARCHIVE_PLATES[4].src}
                alt={ARCHIVE_PLATES[4].alt}
                fill
                unoptimized
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>

            {/* Bottom Full-Width Horizontal Filmstrip — 100% flush edge-to-edge (79..100%) */}
            <section
              aria-hidden={scene !== 4}
              className={`absolute left-0 right-0 top-[79%] bottom-0 overflow-hidden transition-all duration-300 ease-out ${
                scene === 4
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 translate-y-1.5 pointer-events-none"
              }`}
            >
              <div
                ref={archiveTrackRef}
                className="absolute inset-0 overflow-x-auto overflow-y-hidden flex items-stretch gap-0 p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {ARCHIVE_PLATES.map((plate, index) => (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setActivePlateIdx(index)}
                    aria-label={`Open archive photo ${plate.id} full screen`}
                    className="group relative shrink-0 block h-full w-[16vw] lg:w-[13vw] m-0 p-0 border-0 overflow-hidden bg-[#0f2736]/5 text-left"
                  >
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      unoptimized
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* ================= VIEW 5: PROCESS (Aligned strictly to Left 50/50 & Right 74/26) ================= */}
          <div aria-hidden={scene !== 5} className="contents">
            <section className={`${slotClass(scene === 5)} left-[32%] top-0 w-[36%] h-[14%] px-4 flex items-center justify-center text-center`}>
              <h2 className="text-[clamp(18px,1.7vw,24px)] font-normal tracking-[-0.03em] text-[#0f2736]/55">
                Three steps. <span className="text-[#0f2736]">Alert to handover.</span>
              </h2>
            </section>

            {/* Step 01 Left Top (0..50%) */}
            <section className={`${slotClass(scene === 5)} left-0 top-0 w-[32%] h-[50%] px-7 py-5 flex flex-col justify-center gap-3`}>
              <span className="inline-flex items-center justify-center w-9 h-9 border-2 border-[#0f2736] bg-[#b85c44] text-[#f2ede0] text-[12px] shadow-[2px_2px_0_#0f2736] tabular-nums">
                {PROCESS_STEPS[0].num}
              </span>
              <h3 className="text-[19px] font-normal tracking-[-0.025em] text-[#0f2736]">
                {PROCESS_STEPS[0].title}
              </h3>
              <p className="text-[13px] leading-[1.55] text-[#0f2736]/70">
                {PROCESS_STEPS[0].detail}
              </p>
            </section>

            {/* Step 02 Right Top (0..74%) */}
            <section className={`${slotClass(scene === 5)} right-0 top-0 w-[32%] h-[74%] px-7 py-5 flex flex-col justify-center gap-3`}>
              <span className="inline-flex items-center justify-center w-9 h-9 border-2 border-[#0f2736] bg-[#f2ede0] text-[#0f2736] text-[12px] shadow-[2px_2px_0_#0f2736] tabular-nums">
                {PROCESS_STEPS[1].num}
              </span>
              <h3 className="text-[19px] font-normal tracking-[-0.025em] text-[#0f2736]">
                {PROCESS_STEPS[1].title}
              </h3>
              <p className="text-[13px] leading-[1.55] text-[#0f2736]/70">
                {PROCESS_STEPS[1].detail}
              </p>
            </section>

            {/* Step 03 Left Bottom (50..100%) */}
            <section className={`${slotClass(scene === 5)} left-0 top-[50%] w-[32%] h-[50%] px-7 py-5 flex flex-col justify-center gap-3`}>
              <span className="inline-flex items-center justify-center w-9 h-9 border-2 border-[#0f2736] bg-[#f2ede0] text-[#0f2736] text-[12px] shadow-[2px_2px_0_#0f2736] tabular-nums">
                {PROCESS_STEPS[2].num}
              </span>
              <h3 className="text-[19px] font-normal tracking-[-0.025em] text-[#0f2736]">
                {PROCESS_STEPS[2].title}
              </h3>
              <p className="text-[13px] leading-[1.55] text-[#0f2736]/70">
                {PROCESS_STEPS[2].detail}
              </p>
            </section>

            {/* Bottom-Right Proceed CTA (74..100%) */}
            <section className={`${slotClass(scene === 5)} right-0 top-[74%] w-[32%] h-[26%] px-7 py-5 flex items-center justify-between`}>
              <span className="text-[11px] text-[#0f2736]/55 tabular-nums">06 / 07</span>
              <button
                type="button"
                onClick={() => goTo(6)}
                className="h-[34px] px-4 border-2 border-[#0f2736] bg-[#f2ede0] text-[12px] text-[#0f2736] ink-press"
              >
                Proceed to Contact &rarr;
              </button>
            </section>
          </div>

          {/* ================= VIEW 6: CONTACT (Aligned strictly to Left 50/50 & Right 50/50) ================= */}
          <div aria-hidden={scene !== 6} className="contents">
            <section className={`${slotClass(scene === 6)} left-[32%] top-0 w-[36%] h-[14%] px-4 flex items-center justify-center text-[11px] text-[#0f2736]/55 tabular-nums`}>
              07 / 07 &middot; Contact
            </section>

            <section className={`${slotClass(scene === 6)} left-0 top-0 w-[32%] h-[50%] px-7 py-6 flex flex-col justify-center`}>
              <h2 className="text-[clamp(22px,2.4vw,34px)] font-normal leading-[1.04] tracking-[-0.035em] text-[#0f2736]/55">
                Making things work,{" "}
                <span className="text-[#0f2736]">then making them matter.</span>
              </h2>
            </section>

            <section className={`${slotClass(scene === 6)} right-0 top-0 w-[32%] h-[50%] px-7 py-6 flex flex-col justify-center items-start gap-4`}>
              <span className="text-[11px] text-[#0f2736]/60">Direct Email</span>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-block text-[clamp(16px,1.7vw,22px)] font-medium tracking-[-0.02em] text-[#0f2736] border-b-2 border-[#0f2736] pb-1 hover:opacity-75 transition-opacity break-all"
              >
                {CONTACT.email}
              </a>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="h-[34px] px-4 bg-[#b85c44] text-[#f2ede0] border-2 border-[#0f2736] text-[12px] ink-press"
              >
                Open Quick Contact
              </button>
            </section>

            <section className={`${slotClass(scene === 6)} left-0 top-[50%] w-[32%] h-[50%] px-7 py-6 flex flex-col justify-between text-[13px]`}>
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
              <p className="text-[12px] text-[#0f2736]/55">
                &copy; 2026 Mokhamad Dwihardik Kusuma Putra
              </p>
            </section>

            <section className={`${slotClass(scene === 6)} right-0 top-[50%] w-[32%] h-[50%] px-7 py-6 flex flex-col justify-between text-[13px]`}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-[#0f2736]/60 font-medium">location</p>
                  <p className="text-[#0f2736]/90 leading-relaxed">
                    Jakarta, Indonesia
                    <br />
                    {CONTACT.phone}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[#0f2736]/60 font-medium">focus</p>
                  <p className="text-[#0f2736]/90 leading-relaxed">
                    Tencent Cloud &amp; TKE
                    <br />
                    Linux &middot; MikroTik &middot; Web
                  </p>
                </div>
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
