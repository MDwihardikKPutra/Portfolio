"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type SceneIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface ProjectItem {
  name: string;
  tag: string;
  summary: string;
  image: string;
  href?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    name: "Archi Studio",
    tag: "React · Editorial",
    summary: "Architectural studio landing page with minimalist aesthetics and editorial layouts.",
    image: "/images/portfolio/archi-studio.webp",
    href: "https://landing-page-archi-studio.vercel.app/",
  },
  {
    name: "Smart Finance Tracker",
    tag: "Next.js · PostgreSQL",
    summary: "Financial management system for tracking transactions and wealth growth.",
    image: "/images/portfolio/smart-finance.webp",
    href: "https://smart-finance-tracker-smoky.vercel.app/",
  },
  {
    name: "Oceanus Energy",
    tag: "React · Corporate",
    summary: "Corporate company profile focused on sustainable energy sector services.",
    image: "/images/portfolio/oceanus.webp",
    href: "https://oceanusenergy.vercel.app/",
  },
  {
    name: "HRIS Six",
    tag: "Next.js · Prisma",
    summary: "Human Resource Integration System with streamlined attendance and payroll.",
    image: "/images/portfolio/hris-six.webp",
    href: "https://hris-six-pi.vercel.app/",
  },
  {
    name: "PT Puri Ganesha Engineering",
    tag: "React · Full-Stack",
    summary: "Full-stack corporate website for an Indonesian engineering consultancy.",
    image: "/images/portfolio/pge-hero.webp",
    href: "https://pg-engineering.com",
  },
  {
    name: "PGE System",
    tag: "Laravel 11 · Enterprise",
    summary: "Integrated management platform for critical internal office workflows.",
    image: "/images/portfolio/pge-system.webp",
  },
  {
    name: "ScaleUpGo",
    tag: "React · Web Services",
    summary: "Web development agency landing page showcasing modern business solutions.",
    image: "/images/portfolio/scaleupgo.webp",
    href: "https://scaleupgo.vercel.app/",
  },
  {
    name: "Brewhouse",
    tag: "React · Landing Page",
    summary: "Modern coffee shop landing page with clean typography and interactive elements.",
    image: "/images/portfolio/brewhouse.webp",
    href: "https://brewhouse-rho.vercel.app/",
  },
];

const SKILL_GROUPS = [
  {
    category: "Backend",
    items: "Laravel 11, PHP, RESTful API",
  },
  {
    category: "Frontend",
    items: "React, TypeScript, Tailwind CSS, Vite",
  },
  {
    category: "Database",
    items: "MySQL, PostgreSQL",
  },
  {
    category: "Infrastructure & Ops",
    items: "Tencent Cloud & TKE, Docker, TCOP/Grafana/CLS, TrueNAS, MikroTik, Zero Trust",
  },
];

const JOURNALS = [
  {
    num: "01",
    date: "14 Jan 2026",
    readTime: "12 min read",
    title: "Advanced Traffic Management and Security with MikroTik QoS",
    summary: "SNI-based QoS prioritization, VLAN segmentation, and firewall hardening on MikroTik RouterOS.",
    image: "/images/portfolio/journals/mikrotik-qos.webp",
  },
  {
    num: "02",
    date: "29 Oct 2025",
    readTime: "10 min read",
    title: "Deploying Internal Dashboards with Ubuntu and aaPanel",
    summary: "Production deployment of internal web applications on Ubuntu 24.04 managed via aaPanel and Nginx.",
    image: "/images/portfolio/journals/ubuntu-aapanel.webp",
  },
  {
    num: "03",
    date: "28 Aug 2025",
    readTime: "12 min read",
    title: "Centralized Office Server with TrueNAS, Nextcloud, and Cloudflare Tunnel",
    summary: "Zero Trust office file server architecture using TrueNAS Scale, ZFS snapshots, and Nextcloud.",
    image: "/images/portfolio/journals/truenas-zero-trust.webp",
  },
  {
    num: "04",
    date: "04 Jun 2025",
    readTime: "8 min read",
    title: "IoT Key Management Hub with Google Workspace Integration",
    summary: "ESP32 biometric key cabinet integrated with Google Sheets logging and access control.",
    image: "/images/portfolio/journals/iot-key-management.webp",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Observe and isolate fast.",
    detail: "Monitor Tencent Cloud and Kubernetes TKE via TCOP, Grafana, and Tencent CLS SQL queries to isolate HTTP 5xx root causes.",
  },
  {
    num: "02",
    title: "Stabilize under strict SLA.",
    detail: "Audit P0 to P4 compliance across 100 to 120 tickets per month in SDMT TeleOWS with evidence-backed SLA pause reviews, IR, and MOM.",
  },
  {
    num: "03",
    title: "Build, automate, and document.",
    detail: "Standardize L0 handover SOPs, deploy Ubuntu/aaPanel dashboards, harden TrueNAS Zero Trust servers, and configure MikroTik QoS.",
  },
];

const RAIL_STATS = [
  { value: "I", label: "Making things work, without the noise." },
  { value: "II", label: "Then making them matter, line by line." },
  { value: "III", label: "Systems, interfaces, and quiet craft." },
];

const ARCHIVE_PLATES = Array.from({ length: 11 }, (_, i) => {
  const id = String(i + 1).padStart(2, "0");
  return {
    id,
    label: `PLATE ${id}`,
    src: `/images/portfolio/photography/photo-${id}.webp`,
    alt: `Visual archive plate ${id}`,
  };
});

const SCENE_COUNT = 7;
const MAX_PROGRESS = SCENE_COUNT - 1;

// Unique Swiss grid crosshair coordinate for every scroll scene
const SCENE_CROSSHAIRS: { x: number; yVh: number; yPx: number }[] = [
  { x: 55.6, yVh: 59.8, yPx: 0 }, // 0: Home (asymmetric golden split)
  { x: 29, yVh: 0, yPx: 120 },    // 1: About (editorial left rail)
  { x: 22, yVh: 0, yPx: 120 },    // 2: Projects (wide 4x2 gallery)
  { x: 34, yVh: 0, yPx: 128 },    // 3: Log (balanced field notes index)
  { x: 20, yVh: 0, yPx: 120 },    // 4: Archive (wide horizontal filmstrip)
  { x: 42, yVh: 0, yPx: 136 },    // 5: Process (split manifesto)
  { x: 29, yVh: 0, yPx: 120 },    // 6: Contact (closing footer)
];

function interpolateCrosshair(progress: number) {
  const clamped = clamp(progress, 0, MAX_PROGRESS);
  const idx = Math.min(Math.floor(clamped), MAX_PROGRESS - 1);
  const frac = clamped - idx;
  const ease = frac * frac * (3 - 2 * frac);
  const a = SCENE_CROSSHAIRS[idx];
  const b = SCENE_CROSSHAIRS[idx + 1];
  const x = a.x + (b.x - a.x) * ease;
  const yVh = a.yVh + (b.yVh - a.yVh) * ease;
  const yPx = a.yPx + (b.yPx - a.yPx) * ease;
  return {
    left: `${x}%`,
    top: `calc(${yVh}dvh + ${yPx}px)`,
  };
}

const CONTACT_EMAIL = "dikokusumaputra@gmail.com";
const CONTACT_PHONE = "+62 878 5632 4656";
const WHATSAPP_URL = "https://wa.me/6287856324656";
const LINKEDIN_URL = "https://www.linkedin.com/in/mokhamad-dwihardik-kusuma-putra-470854190/";
const GITHUB_URL = "https://github.com/MDwihardikKPutra";

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function sceneOpacity(progress: number, index: number) {
  const dist = Math.abs(progress - index);
  if (dist >= 1.0) return 0;
  const t = 1 - dist;
  return t * t * (3 - 2 * t);
}

function sceneTranslateY(progress: number, index: number) {
  const delta = index - progress;
  return clamp(delta, -1.2, 1.2) * 56;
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

function BrandWordmark({ inverted = false }: { inverted?: boolean }) {
  const text = inverted ? "text-[#f4f3ef]" : "text-[#14140f]";
  return (
    <span
      className={`inline-block select-none text-[16px] font-normal leading-none tracking-[-0.04em] ${text}`}
    >
      Dyko Putra
    </span>
  );
}

export function BaselineHero() {
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [statIdx, setStatIdx] = useState(0);
  const [activeJournal, setActiveJournal] = useState<string>(JOURNALS[0].num);
  const [activePlateIdx, setActivePlateIdx] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<"contact" | null>(null);

  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const snapTimerRef = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const archiveTrackRef = useRef<HTMLDivElement | null>(null);

  const scene = Math.round(progress) as SceneIndex;
  const isDark = scene === 1 || scene === 2 || scene === 4 || scene === 6;
  const headerCtaOpacity = clamp((progress - 0.35) / 0.35, 0, 1);

  const startLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      const diff = targetRef.current - currentRef.current;
      if (reducedMotion || Math.abs(diff) <= 0.0005) {
        currentRef.current = targetRef.current;
        setProgress(currentRef.current);
        rafIdRef.current = null;
        return;
      }
      currentRef.current += diff * 0.095;
      setProgress(currentRef.current);
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, []);

  const scheduleSnap = useCallback(() => {
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
    }
    snapTimerRef.current = window.setTimeout(() => {
      targetRef.current = Math.round(targetRef.current);
      startLoop();
    }, 180);
  }, [startLoop]);

  const goTo = useCallback(
    (next: SceneIndex) => {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
      targetRef.current = next;
      startLoop();
      setMobileMenuOpen(false);
    },
    [startLoop]
  );

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (modalMode || activePlateIdx !== null) return;

      // Allow smooth horizontal browsing inside Scene 4 (Visual Archive)
      const track = archiveTrackRef.current;
      if (
        track &&
        Math.round(currentRef.current) === 4 &&
        e.target instanceof Node &&
        track.contains(e.target)
      ) {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        const canScrollLeft = track.scrollLeft > 1;
        const canScrollRight = track.scrollLeft < track.scrollWidth - track.clientWidth - 1;
        if ((delta > 0 && canScrollRight) || (delta < 0 && canScrollLeft)) {
          e.preventDefault();
          track.scrollLeft += delta * 1.1;
          return;
        }
      }

      e.preventDefault();
      const normalized = clamp(e.deltaY, -180, 180) / 520;
      targetRef.current = clamp(targetRef.current + normalized, 0, MAX_PROGRESS);
      startLoop();
      scheduleSnap();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (activePlateIdx !== null) {
        if (e.key === "Escape") setActivePlateIdx(null);
        if (e.key === "ArrowRight") setActivePlateIdx((p) => (p === null ? null : (p + 1) % ARCHIVE_PLATES.length));
        if (e.key === "ArrowLeft") setActivePlateIdx((p) => (p === null ? null : (p - 1 + ARCHIVE_PLATES.length) % ARCHIVE_PLATES.length));
        return;
      }
      if (e.key === "Escape" && modalMode) {
        setModalMode(null);
        return;
      }
      if (modalMode) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goTo(clamp(Math.round(targetRef.current) + 1, 0, MAX_PROGRESS) as SceneIndex);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goTo(clamp(Math.round(targetRef.current) - 1, 0, MAX_PROGRESS) as SceneIndex);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null || modalMode || activePlateIdx !== null) return;
      const y = e.touches[0]?.clientY ?? touchStartY.current;
      const delta = (touchStartY.current - y) / 360;
      touchStartY.current = y;
      targetRef.current = clamp(targetRef.current + delta, 0, MAX_PROGRESS);
      startLoop();
      scheduleSnap();
    };

    const onTouchEnd = () => {
      touchStartY.current = null;
      scheduleSnap();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      if (snapTimerRef.current !== null) window.clearTimeout(snapTimerRef.current);
    };
  }, [activePlateIdx, goTo, modalMode, scheduleSnap, startLoop]);

  const navLinks: { label: string; target: SceneIndex }[] = [
    { label: "Home", target: 0 },
    { label: "About", target: 1 },
    { label: "Projects", target: 2 },
    { label: "Log", target: 3 },
    { label: "Archive", target: 4 },
    { label: "Process", target: 5 },
  ];

  const cycleStat = (delta: number) => {
    setStatIdx((prev) => (prev + delta + RAIL_STATS.length) % RAIL_STATS.length);
  };

  const currentStat = RAIL_STATS[statIdx];

  const stageBg =
    scene === 0 || scene === 3 || scene === 5
      ? "bg-[#f4f3ef] text-[#14140f] paper-grain"
      : "bg-[#14140f] text-[#f4f3ef]";

  const lineColor = isDark ? "border-[#f4f3ef]/30" : "border-[#14140f]/25";
  const railOpacity = clamp((progress - 0.15) / 0.65, 0, 1);
  const { left: crossLeft, top: crossTop } = interpolateCrosshair(progress);
  const crossLineBg = isDark ? "bg-[#f4f3ef]/30" : "bg-[#14140f]/28";

  return (
    <div
      className={`fixed inset-0 w-screen h-[100dvh] overflow-hidden transition-colors duration-500 ease-out ${stageBg}`}
    >
      {/* ONE UNIFIED CONTINUOUS CROSSHAIR RIG (morphs to a unique layout on every scroll scene) */}
      <div
        aria-hidden="true"
        className={`hidden md:block fixed top-0 bottom-0 w-[1px] z-40 pointer-events-none transition-colors duration-500 ${crossLineBg}`}
        style={{ left: crossLeft }}
      />
      <div
        aria-hidden="true"
        className={`hidden md:block fixed left-0 right-0 h-[1px] z-40 pointer-events-none transition-colors duration-500 ${crossLineBg}`}
        style={{ top: crossTop }}
      />
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`hidden md:block fixed w-6 h-6 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none transition-colors duration-500 ${
          isDark ? "text-[#f4f3ef]/75" : "text-[#14140f]/75"
        }`}
        style={{ left: crossLeft, top: crossTop }}
      >
        <path d="M12 0V24M0 12H24" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Continuous top progress bar */}
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 h-[3px] z-50 transition-colors duration-500 ${
          isDark ? "bg-[#f4f3ef]" : "bg-[#14140f]"
        }`}
        style={{ width: `${(progress / MAX_PROGRESS) * 100}%` }}
      />

      {/* PERSISTENT DESKTOP HEADER */}
      <header
        className="hidden md:grid fixed top-0 left-0 right-0 z-30"
        style={{ gridTemplateColumns: `${crossLeft} 1fr` }}
      >
        <div className="px-[26px] py-[16px] flex flex-col gap-2">
          <button
            type="button"
            onClick={() => goTo(0)}
            aria-label="Dyko Putra Home"
            className="w-fit hover:opacity-75 transition-opacity"
          >
            <BrandWordmark inverted={isDark} />
          </button>

          <div
            className={`flex items-center gap-3 pt-1 ${
              headerCtaOpacity > 0.15 ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{
              opacity: headerCtaOpacity,
              transform: `translate3d(0, ${(1 - headerCtaOpacity) * 6}px, 0)`,
            }}
            aria-hidden={headerCtaOpacity <= 0.15}
          >
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              tabIndex={headerCtaOpacity > 0.15 ? 0 : -1}
              className={`h-[32px] px-3 inline-flex items-center gap-1.5 text-[12px] font-normal tracking-[-0.02em] border-2 ${
                isDark
                  ? "bg-[#f4f3ef] text-[#14140f] border-[#f4f3ef] ink-press-dark"
                  : "bg-[#14140f] text-[#f4f3ef] border-[#14140f] ink-press"
              }`}
            >
              <span>Email me</span>
              <ArrowUpRight />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={headerCtaOpacity > 0.15 ? 0 : -1}
              className={`h-[32px] px-3 inline-flex items-center gap-1.5 text-[12px] font-normal tracking-[-0.02em] border-2 ${
                isDark
                  ? "bg-[#14140f] text-[#f4f3ef] border-[#f4f3ef] ink-press-dark"
                  : "bg-[#f4f3ef] text-[#14140f] border-[#14140f] ink-press"
              }`}
            >
              <span>LinkedIn</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="px-[20px] lg:px-[28px] py-[20px] flex items-start justify-between gap-3 text-[12px] lg:text-[13px] leading-[1.22] tracking-[-0.02em]">
          <p className="hidden lg:block font-normal shrink-0">
            (Cloud Operations &amp;
            <br />
            Web Engineer)
          </p>

          <nav aria-label="Primary" className="flex items-center gap-x-3.5 lg:gap-x-5">
            {navLinks.map((item) => {
              const active = scene === item.target;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => goTo(item.target)}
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

          <div className="flex flex-col items-end gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setModalMode("contact")}
              className="font-normal hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE TOP BAR */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-30 px-4 pt-5 pb-3 flex items-center justify-between gap-3">
        <button type="button" onClick={() => goTo(0)} aria-label="Dyko Putra Home" className="min-h-[44px] inline-flex items-center">
          <BrandWordmark inverted={isDark} />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setModalMode("contact")}
            className={`min-h-[44px] px-4 inline-flex items-center text-[12px] font-medium ${
              isDark ? "bg-white text-[#000000]" : "bg-[#000000] text-white"
            }`}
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
                <span
                  key={i}
                  className={`w-[4px] h-[4px] rounded-full ${isDark ? "bg-white" : "bg-[#000000]"}`}
                />
              ))}
            </span>
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`md:hidden fixed inset-x-0 top-[68px] z-40 px-4 py-4 border-y flex flex-col gap-2 ${
            isDark
              ? "bg-[#000000] border-white/30 text-white"
              : "bg-[#ffffff] border-black/25 text-black"
          }`}
        >
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => goTo(item.target)}
              className="text-left min-h-[44px] py-2.5 text-[16px] font-medium tracking-[-0.02em]"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}

      {/* RIGHT-EDGE CONTINUOUS PROGRESS RAIL */}
      <div
        className="hidden md:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2"
        aria-label="Scene navigation"
      >
        {Array.from({ length: SCENE_COUNT }).map((_, i) => {
          const proximity = clamp(1 - Math.abs(progress - i), 0, 1);
          return (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i as SceneIndex)}
              aria-label={`Go to section ${i + 1}`}
              aria-current={scene === i ? "step" : undefined}
              className={`w-1.5 transition-colors duration-300 ${
                isDark ? "bg-white" : "bg-[#000000]"
              }`}
              style={{
                height: `${6 + proximity * 18}px`,
                opacity: 0.25 + proximity * 0.75,
              }}
            />
          );
        })}
      </div>

      {/* ================= MAIN STAGE ================= */}
      <main>
        {/* ================= SCENE 0: HERO ================= */}
        <section
          aria-hidden={scene !== 0}
          className={`absolute inset-0 will-change-transform ${
            scene === 0 ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{
            opacity: sceneOpacity(progress, 0),
            transform: `translate3d(0, ${sceneTranslateY(progress, 0)}px, 0)`,
          }}
        >
          <div className="hidden md:grid md:grid-cols-[55.6%_44.4%] md:grid-rows-[59.8%_40.2%] w-full h-full">
            <div className="flex flex-col justify-end p-[26px] pb-[24px] min-h-0">
              <div className="max-w-[500px] space-y-5">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => goTo(2)}
                    className="h-[40px] px-5 inline-flex items-center bg-[#14140f] text-[#f4f3ef] border-2 border-[#14140f] text-[13px] font-normal tracking-[-0.02em] ink-press"
                  >
                    View selected projects
                  </button>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="h-[40px] px-4 inline-flex items-center gap-2 bg-[#f4f3ef] text-[#14140f] border-2 border-[#14140f] text-[13px] font-normal tracking-[-0.02em] ink-press"
                  >
                    <span>Send an email</span>
                    <ArrowUpRight />
                  </a>
                </div>
                <div className="text-[14px] font-medium leading-[1.35] tracking-[-0.015em] text-[#14140f]/70 space-y-3 max-w-[470px]">
                  <p>
                    <span className="font-normal text-[#14140f]">
                      Mokhamad Dwihardik Kusuma Putra (Dyko).
                    </span>{" "}
                    Cloud Operations, IT Infrastructure, and Web Engineer in Jakarta. Handling Tencent Cloud TKE, P0 to P4 SLAs, MikroTik networks, and internal web apps.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-end p-[26px] pl-[28px] pb-[24px] min-h-0">
              <h1 className="text-[clamp(32px,3.1vw,46px)] font-normal leading-[0.94] tracking-[-0.04em] text-[#14140f]/55">
                Making things work,
                <br />
                <span className="text-[#14140f]">then making them matter.</span>
              </h1>
            </div>

            <div className="flex flex-col justify-end p-[26px] pt-[20px] min-h-0">
              <p className="text-[12px] font-medium tracking-[-0.01em] text-[#14140f]/60">
                Jakarta, Indonesia &middot; Portfolio
              </p>
            </div>

            <div className="p-0 min-h-0 flex">
              <button
                type="button"
                onClick={() => goTo(1)}
                className="group relative w-full h-full overflow-hidden bg-[#14140f] flex flex-col items-start justify-end p-5 text-left"
              >
                <Image
                  src="/images/portfolio/hero.webp"
                  alt="M. Dwihardik Kusuma Putra overlooking the sea"
                  fill
                  priority
                  unoptimized
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14140f]/80 via-[#14140f]/20 to-transparent" />
                <span className="relative z-10 text-[14px] font-normal tracking-[-0.02em] text-[#f4f3ef]">
                  M. Dwihardik Kusuma Putra
                </span>
                <span className="relative z-10 text-[11px] font-medium text-[#f4f3ef]/80">
                  Scroll smoothly to explore &darr;
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Hero */}
          <div className="md:hidden px-4 pt-24 pb-8 h-full flex flex-col justify-between">
            <div>
              <p className="max-w-[350px] text-[36px] font-normal leading-[0.96] tracking-[-0.03em] text-black/55">
                Making things work,{" "}
                <span className="text-black">then making them matter.</span>
              </p>
              <p className="mt-6 max-w-[310px] text-[14px] font-medium leading-[1.35] text-black/70">
                <span className="font-normal text-black">
                  Dyko Putra. Cloud Operations, IT Infrastructure &amp; Web Engineer.
                </span>{" "}
                Jakarta, Indonesia.
              </p>
              <button
                type="button"
                onClick={() => goTo(2)}
                className="mt-6 min-h-[44px] px-5 inline-flex items-center bg-[#000000] text-white text-[13px] font-medium"
              >
                View projects
              </button>
            </div>
            <button
              type="button"
              onClick={() => goTo(1)}
              className="relative overflow-hidden bg-[#000000] border border-black/15 aspect-[16/9] w-full flex flex-col items-start justify-end p-4 text-left"
            >
              <Image
                src="/images/portfolio/hero.webp"
                alt="M. Dwihardik Kusuma Putra overlooking the sea"
                fill
                priority
                unoptimized
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <span className="relative z-10 text-[14px] font-medium text-white">M. Dwihardik Kusuma Putra</span>
              <span className="relative z-10 text-[11px] text-white/80">Swipe up to explore</span>
            </button>
          </div>
        </section>

        {/* ================= MORPHING CROSSHAIR FRAME FOR SCENES 1..5 ================= */}
        <div
          className={`absolute inset-0 pt-[112px] md:pt-[var(--cross-top)] grid grid-cols-1 md:grid-cols-[var(--cross-left)_1fr] will-change-[opacity] ${
            progress >= 0.45 ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={
            {
              opacity: railOpacity,
              "--cross-left": crossLeft,
              "--cross-top": crossTop,
            } as React.CSSProperties
          }
        >
          <aside
            className="hidden md:flex flex-col justify-between h-full px-[26px] py-[28px]"
          >
            <div className="relative flex-1 min-h-0 overflow-hidden max-w-[300px] text-[14px] leading-[1.38] tracking-[-0.015em]">
              <div
                aria-hidden={scene !== 1}
                className="absolute inset-x-0 top-0 space-y-4 pointer-events-none will-change-transform"
                style={{
                  opacity: sceneOpacity(progress, 1),
                  transform: `translate3d(0, ${clamp(1 - progress, -1, 1) * 18}px, 0)`,
                }}
              >
                <div className="relative w-[112px] aspect-square overflow-hidden border-2 border-[#f4f3ef]/30 bg-[#f4f3ef]/5 mb-2">
                  <Image
                    src="/images/portfolio/profile.webp"
                    alt="Dyko Putra portrait"
                    fill
                    unoptimized
                    className="object-cover object-center"
                  />
                </div>
                <p className="font-normal text-white">D4 Informatics Engineering</p>
                <p className="text-white/65">
                  Politeknik Negeri Malang (2020 to 2024). Thesis on Deep Learning Content-Based Image Retrieval using Inception V3 CNN.
                </p>
              </div>

              <div
                aria-hidden={scene !== 2}
                className="absolute inset-x-0 top-0 space-y-4 pointer-events-none will-change-transform"
                style={{
                  opacity: sceneOpacity(progress, 2),
                  transform: `translate3d(0, ${clamp(2 - progress, -1, 1) * 18}px, 0)`,
                }}
              >
                <p className="font-normal text-white">Selected web builds.</p>
                <p className="text-white/65">
                  Corporate profiles, internal HR and workflow platforms, and editorial web apps built with React, Next.js, and Laravel.
                </p>
              </div>

              <div
                aria-hidden={scene !== 3}
                className="absolute inset-x-0 top-0 space-y-4 pointer-events-none will-change-transform"
                style={{
                  opacity: sceneOpacity(progress, 3),
                  transform: `translate3d(0, ${clamp(3 - progress, -1, 1) * 18}px, 0)`,
                }}
              >
                <p className="font-normal text-black">Field write-ups.</p>
                <p className="text-black/65">
                  Hands-on documentation covering MikroTik QoS, Ubuntu &amp; aaPanel, TrueNAS Zero Trust, and ESP32 IoT hardware.
                </p>
              </div>

              <div
                aria-hidden={scene !== 4}
                className="absolute inset-x-0 top-0 space-y-4 pointer-events-none will-change-transform"
                style={{
                  opacity: sceneOpacity(progress, 4),
                  transform: `translate3d(0, ${clamp(4 - progress, -1, 1) * 18}px, 0)`,
                }}
              >
                <p className="font-normal text-white">Visual archive.</p>
                <p className="text-white/65">
                  Eleven selected frames from the field. Use the arrows below the strip or click any plate to inspect full screen.
                </p>
              </div>

              <div
                aria-hidden={scene !== 5}
                className="absolute inset-x-0 top-0 space-y-4 pointer-events-none will-change-transform"
                style={{
                  opacity: sceneOpacity(progress, 5),
                  transform: `translate3d(0, ${clamp(5 - progress, -1, 1) * 18}px, 0)`,
                }}
              >
                <p className="font-normal text-black">Three steps. Zero guesswork.</p>
                <p className="text-black/65">
                  Observe in production, govern SLAs with evidence, and ship documentation teams can maintain.
                </p>
              </div>

              <div
                aria-hidden={scene !== 6}
                className="absolute inset-x-0 top-0 space-y-4 pointer-events-none will-change-transform"
                style={{
                  opacity: sceneOpacity(progress, 6),
                  transform: `translate3d(0, ${clamp(6 - progress, -1, 1) * 18}px, 0)`,
                }}
              >
                <p className="font-normal text-white">Open for opportunities.</p>
                <p className="text-white/65">
                  Cloud Operations, IT Infrastructure, DevOps support, or full-stack web engineering roles.
                </p>
              </div>
            </div>

            <div className={`pt-6 border-t space-y-3 ${lineColor}`}>
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => cycleStat(-1)}
                    aria-label="Previous note"
                    className="hover:opacity-100 opacity-70"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleStat(1)}
                    aria-label="Next note"
                    className="hover:opacity-100 opacity-70"
                  >
                    &rarr;
                  </button>
                </div>
                <span className="font-mono text-[12px] opacity-60">
                  {statIdx + 1}/{RAIL_STATS.length}
                </span>
              </div>

              <div className="flex items-end gap-4">
                <span className="font-serif text-[48px] leading-none tracking-[-0.03em]">
                  {currentStat.value}
                </span>
                <span
                  className={`text-[12px] leading-[1.25] pb-1 max-w-[160px] ${
                    isDark ? "text-white/70" : "text-black/65"
                  }`}
                >
                  {currentStat.label}
                </span>
              </div>
            </div>
          </aside>

          <div className="relative h-full overflow-hidden">
            {/* SCENE 1: ABOUT & EXPERIENCE */}
            <section
              aria-hidden={scene !== 1}
              className={`absolute inset-0 px-5 md:px-[36px] py-6 md:py-10 flex flex-col justify-between gap-6 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden will-change-transform ${
                scene === 1 ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                opacity: sceneOpacity(progress, 1),
                transform: `translate3d(0, ${sceneTranslateY(progress, 1)}px, 0)`,
              }}
            >
              <h2 className="text-[clamp(24px,2.9vw,42px)] font-normal leading-[1.08] tracking-[-0.03em] text-white/55 max-w-[26ch]">
                Keeping infrastructure steady,{" "}
                <span className="text-white">
                  and building the tools on top.
                </span>
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/25 pt-6">
                <div className="space-y-2">
                  <p className="text-[12px] font-mono text-white/60">Jun 2026 - Present</p>
                  <h3 className="text-[19px] font-normal tracking-[-0.02em] text-white">
                    L1 Technical Support / Cloud Operations
                  </h3>
                  <p className="text-[13px] text-white/80">PT XLSMART Telecom Sejahtera Tbk</p>
                  <p className="text-[14px] leading-[1.5] text-white/65">
                    Monitoring Tencent Cloud and TKE via TCOP and Grafana, HTTP 5xx RCA with APM traces and CLS SQL, P0 to P4 SLA audits (100 to 120 tickets/mo in SDMT TeleOWS), and L0 handover PIC to Huawei.
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-[12px] font-mono text-white/60">Apr 2025 - Jun 2026</p>
                  <h3 className="text-[19px] font-normal tracking-[-0.02em] text-white">
                    IT Staff &amp; Document Control
                  </h3>
                  <p className="text-[13px] text-white/80">PT Puri Ganesha Engineering</p>
                  <p className="text-[14px] leading-[1.5] text-white/65">
                    TrueNAS Scale and Nextcloud behind Cloudflare Zero Trust Tunnel with automated ZFS snapshots, Ubuntu 24.04 internal web apps, MikroTik SNI QoS and VLAN isolation, and ESP32 biometric key hub.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/25 pt-5 text-[12px]">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category} className="space-y-1">
                    <p className="font-normal text-white">{group.category}</p>
                    <p className="text-white/65 leading-[1.45]">{group.items}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* SCENE 2: PROJECTS */}
            <section
              aria-hidden={scene !== 2}
              className={`absolute inset-0 px-5 md:px-[36px] py-6 md:py-8 flex flex-col justify-between gap-4 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden will-change-transform ${
                scene === 2 ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                opacity: sceneOpacity(progress, 2),
                transform: `translate3d(0, ${sceneTranslateY(progress, 2)}px, 0)`,
              }}
            >
              <div className="min-h-0 flex-1 flex flex-col justify-center">
                <h2 className="text-[clamp(22px,2.4vw,34px)] font-normal tracking-[-0.03em] text-white/55 mb-5">
                  Selected work.{" "}
                  <span className="text-white">Web &amp; internal systems.</span>
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                  {PROJECTS.map((project) => {
                    const card = (
                      <div className="flex flex-col gap-2">
                        <div className="relative w-full aspect-[16/10] overflow-hidden border border-[#f4f3ef]/20 bg-[#f4f3ef]/5">
                          <Image
                            src={project.image}
                            alt={`${project.name} preview`}
                            fill
                            unoptimized
                            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="flex items-baseline justify-between gap-2 min-w-0">
                          <span className="text-[13px] font-medium tracking-[-0.015em] text-[#f4f3ef] truncate group-hover:underline underline-offset-4">
                            {project.name}
                          </span>
                          {project.href && (
                            <ArrowUpRight className="w-2.5 h-2.5 shrink-0 text-[#f4f3ef]/60 group-hover:text-[#f4f3ef]" />
                          )}
                        </div>
                        <span className="text-[11px] font-normal text-[#f4f3ef]/55 -mt-1.5 truncate">
                          {project.tag}
                        </span>
                      </div>
                    );

                    return project.href ? (
                      <a
                        key={project.name}
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        {card}
                      </a>
                    ) : (
                      <div key={project.name} className="group block">
                        {card}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-end justify-between gap-4 pt-3 text-[12px] text-white/60">
                <span>Click any project with an arrow to open live site</span>
                <span className="font-mono">03 / 07</span>
              </div>
            </section>

            {/* SCENE 3: ENGINEERING LOG (#f4f3ef) */}
            <section
              aria-hidden={scene !== 3}
              className={`absolute inset-0 px-5 md:px-[36px] py-6 md:py-8 flex flex-col justify-between gap-4 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden will-change-transform ${
                scene === 3 ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                opacity: sceneOpacity(progress, 3),
                transform: `translate3d(0, ${sceneTranslateY(progress, 3)}px, 0)`,
              }}
            >
              <div className="min-h-0 flex flex-col">
                <h2 className="text-[clamp(22px,2.4vw,34px)] font-normal tracking-[-0.03em] text-black/55 mb-4">
                  Engineering log.{" "}
                  <span className="text-black">Field write-ups.</span>
                </h2>
                <ul className="border-t border-black/25">
                  {JOURNALS.map((journal) => {
                    const isOpen = activeJournal === journal.num;
                    return (
                      <li key={journal.num} className="border-b border-black/25">
                        <button
                          type="button"
                          onClick={() => setActiveJournal(isOpen ? "" : journal.num)}
                          className="w-full py-3.5 flex items-baseline justify-between gap-4 text-left hover:bg-black/[0.03] transition-colors"
                        >
                          <div className="flex items-baseline gap-4 min-w-0">
                            <span className="text-[12px] font-mono text-black/55 shrink-0">
                              {journal.num}
                            </span>
                            <span className="text-[15px] md:text-[18px] font-normal tracking-[-0.02em] text-black truncate">
                              {journal.title}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-black/60 shrink-0">
                            {journal.date}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="pb-4 flex flex-col sm:flex-row sm:items-center gap-4 text-[13px] text-black/75">
                            <div className="relative w-full sm:w-[168px] aspect-[16/10] shrink-0 overflow-hidden border-2 border-[#14140f] bg-[#14140f]/5">
                              <Image
                                src={journal.image}
                                alt={journal.title}
                                fill
                                unoptimized
                                className="object-cover object-center"
                              />
                            </div>
                            <div className="space-y-1 min-w-0">
                              <p className="max-w-[52ch] leading-relaxed">{journal.summary}</p>
                              <p className="text-[11px] font-mono text-black/55">{journal.readTime}</p>
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex items-end justify-between gap-4 pt-3 text-[12px] text-black/60">
                <button
                  type="button"
                  onClick={() => goTo(4)}
                  className="font-medium text-black underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  Open Visual Archive (11 photos) &rarr;
                </button>
                <span className="font-mono">04 / 07</span>
              </div>
            </section>

            {/* SCENE 4: VISUAL ARCHIVE (in-page horizontal filmstrip) */}
            <section
              aria-hidden={scene !== 4}
              className={`absolute inset-0 flex flex-col justify-between pt-6 md:pt-8 pb-0 will-change-transform ${
                scene === 4 ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                opacity: sceneOpacity(progress, 4),
                transform: `translate3d(0, ${sceneTranslateY(progress, 4)}px, 0)`,
              }}
            >
              <div className="px-5 md:px-[28px] flex items-end justify-between gap-4">
                <h2 className="text-[clamp(22px,2.4vw,34px)] font-normal tracking-[-0.03em] text-[#f4f3ef]/55">
                  Visual archive.{" "}
                  <span className="text-[#f4f3ef]">Eleven frames.</span>
                </h2>
                <div className="flex items-center gap-2 text-[12px] text-[#f4f3ef]/75">
                  <button
                    type="button"
                    onClick={() => archiveTrackRef.current?.scrollBy({ left: -420, behavior: "smooth" })}
                    aria-label="Scroll archive left"
                    className="min-w-[36px] min-h-[36px] border border-[#f4f3ef]/25 hover:border-[#f4f3ef] transition-colors"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={() => archiveTrackRef.current?.scrollBy({ left: 420, behavior: "smooth" })}
                    aria-label="Scroll archive right"
                    className="min-w-[36px] min-h-[36px] border border-[#f4f3ef]/25 hover:border-[#f4f3ef] transition-colors"
                  >
                    &rarr;
                  </button>
                </div>
              </div>

              <div
                ref={archiveTrackRef}
                className="w-full overflow-x-auto overflow-y-hidden flex items-end gap-[8px] px-5 md:px-0 pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {ARCHIVE_PLATES.map((plate, index) => (
                  <figure key={plate.id} className="shrink-0 flex flex-col gap-2">
                    <figcaption className="text-[10px] font-normal uppercase tracking-[0.05em] text-[#f4f3ef]/70 pl-0.5">
                      {plate.label}
                    </figcaption>
                    <button
                      type="button"
                      onClick={() => setActivePlateIdx(index)}
                      aria-label={`Open ${plate.label} full screen`}
                      className="group relative block h-[clamp(220px,50dvh,560px)] w-[70vw] sm:w-[38vw] md:w-[24vw] overflow-hidden bg-[#f4f3ef]/5 text-left"
                    >
                      <Image
                        src={plate.src}
                        alt={plate.alt}
                        fill
                        unoptimized
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </button>
                  </figure>
                ))}
              </div>
            </section>

            {/* SCENE 5: PROCESS (#f4f3ef) */}
            <section
              aria-hidden={scene !== 5}
              className={`absolute inset-0 px-5 md:px-[36px] py-8 md:py-10 flex flex-col justify-center gap-6 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden will-change-transform ${
                scene === 5 ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                opacity: sceneOpacity(progress, 5),
                transform: `translate3d(0, ${sceneTranslateY(progress, 5)}px, 0)`,
              }}
            >
              <h2 className="text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.02] tracking-[-0.035em] text-black/55">
                Three steps.{" "}
                <span className="text-black">Clear from alert to handover.</span>
              </h2>
              <div className="border-t border-black/25">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="grid grid-cols-12 gap-y-2 md:gap-x-6 py-7 border-b border-black/25 items-baseline"
                  >
                    <span className="col-span-12 md:col-span-2 text-[13px] font-mono text-black/60">
                      {step.num}
                    </span>
                    <h3 className="col-span-12 md:col-span-5 text-[20px] font-normal tracking-[-0.025em] text-black">
                      {step.title}
                    </h3>
                    <p className="col-span-12 md:col-span-5 text-[14px] leading-[1.5] text-black/70">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SCENE 6: CONTACT / FOOTER (#14140f) */}
            <section
              aria-hidden={scene !== 6}
              className={`absolute inset-0 px-5 md:px-[36px] py-8 md:py-12 flex flex-col justify-between gap-6 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden will-change-transform ${
                scene === 6 ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                opacity: sceneOpacity(progress, 6),
                transform: `translate3d(0, ${sceneTranslateY(progress, 6)}px, 0)`,
              }}
            >
              <div className="space-y-4">
                <h2 className="text-[clamp(30px,4vw,54px)] font-normal leading-[1.0] tracking-[-0.035em] text-white/55">
                  Making things work,{" "}
                  <span className="text-white">then making them matter.</span>
                </h2>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-block text-[clamp(20px,2.6vw,34px)] font-medium tracking-[-0.02em] text-white border-b-2 border-white pb-1 hover:opacity-75 transition-opacity break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-white/20 text-[13px]">
                <div className="space-y-2">
                  <p className="text-white/60 font-medium">navigation</p>
                  <ul className="space-y-1.5">
                    <li>
                      <button type="button" onClick={() => goTo(0)} className="hover:opacity-70">
                        Home
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => goTo(1)} className="hover:opacity-70">
                        About
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => goTo(2)} className="hover:opacity-70">
                        Projects
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => goTo(3)} className="hover:opacity-70">
                        Log
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => goTo(4)} className="hover:opacity-70">
                        Archive
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => goTo(5)} className="hover:opacity-70">
                        Process
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-white/60 font-medium">socials</p>
                  <ul className="space-y-1.5 text-white">
                    <li>
                      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                        LinkedIn
                      </a>
                    </li>
                    <li>
                      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                        GitHub
                      </a>
                    </li>
                    <li>
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                        WhatsApp
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-white/60 font-medium">location</p>
                  <p className="text-white/90 leading-relaxed">
                    Jakarta, Indonesia
                    <br />
                    {CONTACT_PHONE}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-white/60 font-medium">focus</p>
                  <p className="text-white/90 leading-relaxed">
                    Tencent Cloud &amp; TKE
                    <br />
                    Linux · MikroTik · Web
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[12px] text-white/60">
                <span>&copy; 2026 Mokhamad Dwihardik Kusuma Putra</span>
                <button
                  type="button"
                  onClick={() => goTo(0)}
                  className="text-white font-medium hover:opacity-70"
                >
                  Back to top &uarr;
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Full-screen Archive plate viewer */}
      {activePlateIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${ARCHIVE_PLATES[activePlateIdx].label} full screen view`}
          onClick={() => setActivePlateIdx(null)}
          className="fixed inset-0 z-50 bg-[#14140f]/95 text-[#f4f3ef] p-5 md:p-10 flex flex-col justify-between"
        >
          <div
            className="flex items-center justify-between text-[11px] font-normal uppercase tracking-[0.06em]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular-nums">
              {ARCHIVE_PLATES[activePlateIdx].label} / {String(ARCHIVE_PLATES.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setActivePlateIdx(null)}
              className="min-h-[44px] px-4 border border-[#f4f3ef]/35 hover:bg-[#f4f3ef] hover:text-[#14140f] transition-colors"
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
              className="min-h-[44px] px-4 border border-[#f4f3ef]/25 hover:border-[#f4f3ef] transition-colors"
            >
              &larr; Prev
            </button>
            <span className="hidden sm:inline opacity-55">
              Arrow keys &middot; Esc to close
            </span>
            <button
              type="button"
              onClick={() => setActivePlateIdx((p) => (p === null ? null : (p + 1) % ARCHIVE_PLATES.length))}
              className="min-h-[44px] px-4 border border-[#f4f3ef]/25 hover:border-[#f4f3ef] transition-colors"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Contact modal */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Dyko Putra"
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-[420px] bg-[#000000] border border-white/25 text-white p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-[22px] font-normal tracking-[-0.03em]">Let&apos;s talk directly.</h2>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close dialog"
                className="text-[13px] font-medium text-white/70 hover:text-white"
              >
                Close
              </button>
            </div>

            <p className="text-[14px] text-white/75 leading-relaxed">
              Reach out for Cloud Operations, IT Infrastructure, or full-stack web engineering collaboration.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="w-full h-11 bg-[#f4f3ef] text-[#14140f] border-2 border-[#f4f3ef] text-[13px] font-normal flex items-center justify-center gap-2 ink-press-dark"
              >
                <span>{CONTACT_EMAIL}</span>
                <ArrowUpRight />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 bg-[#14140f] border-2 border-[#f4f3ef] text-[#f4f3ef] text-[13px] font-normal flex items-center justify-center gap-2 ink-press-dark"
              >
                <span>WhatsApp ({CONTACT_PHONE})</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
