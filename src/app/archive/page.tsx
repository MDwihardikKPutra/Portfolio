"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ARCHIVE_PLATES as PLATES } from "@/lib/portfolio-data";

export default function ArchivePage() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState({ hh: "00", mm: "00", angle: 0 });

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).formatToParts(now);
        const hh = parts.find((p) => p.type === "hour")?.value ?? "00";
        const mm = parts.find((p) => p.type === "minute")?.value ?? "00";
        const hourNum = Number(hh) + Number(mm) / 60;
        const angle = (hourNum / 24) * 360 - 90;
        setClock({ hh, mm, angle });
      } catch {
        // leave default
      }
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Convert vertical mouse wheel into smooth horizontal gallery scrolling
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (activeIndex !== null) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY * 1.1;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [activeIndex]);

  const stepLightbox = useCallback((delta: number) => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + PLATES.length) % PLATES.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, stepLightbox]);

  const activePlate = activeIndex !== null ? PLATES[activeIndex] : null;
  const dotX = 50 + 34 * Math.cos((clock.angle * Math.PI) / 180);
  const dotY = 50 + 34 * Math.sin((clock.angle * Math.PI) / 180);

  return (
    <main className="h-[100dvh] w-screen overflow-hidden flex flex-col justify-between bg-[#0f2736] text-[#f2ede0]">
      {/* Minimal upper top bar matching brandonyasin.com */}
      <header className="shrink-0 w-full px-4 md:px-6 pt-4 md:pt-5 flex items-start justify-between text-[10px] md:text-[11px] font-normal uppercase leading-[1.2] tracking-[0.04em]">
        {/* Far left stacked name */}
        <Link
          href="/"
          className="min-h-[44px] inline-flex flex-col justify-start hover:opacity-65 transition-opacity"
        >
          <span>Dyko</span>
          <span>Putra</span>
        </Link>

        {/* Left-center subtle monoline signature mark */}
        <span
          aria-hidden="true"
          className="hidden sm:inline-block pt-1 select-none opacity-80"
        >
          <svg viewBox="0 0 88 32" className="w-[74px] h-[26px]" fill="none">
            <path
              d="M6 26C10 12 20 5 29 5C37 5 39 11 33 17C27 23 15 24 9 20M44 10C41 20 39 27 42 28C45 29 50 18 54 14C56 12 58 14 57 18C56 22 52 24 49 22M64 22H66"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </span>

        {/* Center-right stacked nav */}
        <div className="flex flex-col items-start gap-[2px]">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            className="text-left hover:opacity-65 transition-opacity"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <Link href="/" className="hover:opacity-65 transition-opacity">
            Index
          </Link>
        </div>

        {/* Far right local time + circular dial */}
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex flex-col items-start tabular-nums">
            <span className="opacity-80">Local Time</span>
            <span className="tracking-[0.14em]">
              {clock.hh} {clock.mm}
            </span>
          </div>
          <svg
            viewBox="0 0 100 100"
            className="w-9 h-9 md:w-10 md:h-10 shrink-0 text-[#f2ede0]/75"
            aria-label={`Jakarta time ${clock.hh}:${clock.mm}`}
          >
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <circle cx={dotX} cy={dotY} r="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </div>
      </header>

      {/* Quiet dropdown menu */}
      {menuOpen && (
        <nav
          aria-label="Archive navigation"
          className="fixed top-[68px] left-1/2 -translate-x-1/2 z-40 bg-[#0f2736] border border-[#f2ede0]/25 px-6 py-4 flex items-center gap-6 text-[11px] uppercase tracking-[0.06em]"
        >
          <Link href="/" className="hover:opacity-60 transition-opacity">
            Portfolio
          </Link>
          <button
            type="button"
            onClick={() => {
              setActiveIndex(0);
              setMenuOpen(false);
            }}
            className="hover:opacity-60 transition-opacity"
          >
            Slideshow
          </button>
        </nav>
      )}

      {/* Bottom-anchored horizontal strip flush to viewport floor */}
      <div
        ref={trackRef}
        className="w-full overflow-x-auto overflow-y-hidden flex items-end gap-[8px] px-0 pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PLATES.map((plate, index) => (
          <button
            key={plate.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open archive photo ${plate.id} full screen`}
            className="group relative shrink-0 block h-[56dvh] w-[72vw] sm:w-[40vw] md:w-[27vw] overflow-hidden bg-[#f2ede0]/5 text-left"
          >
            <Image
              src={plate.src}
              alt={plate.alt}
              fill
              unoptimized
              priority={index < 4}
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </button>
        ))}
      </div>

      {/* Full-screen plate viewer */}
      {activePlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Archive photo ${activePlate.id} full screen view`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-[#0f2736]/95 text-[#f2ede0] p-5 md:p-10 flex flex-col justify-between"
        >
          <div
            className="flex items-center justify-between text-[11px] font-normal uppercase tracking-[0.06em]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular-nums">
              {activePlate.id} / {String(PLATES.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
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
              key={activePlate.src}
              src={activePlate.src}
              alt={activePlate.alt}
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
              onClick={() => stepLightbox(-1)}
              className="min-h-[44px] px-4 border border-[#f2ede0]/25 hover:border-[#f2ede0] transition-colors"
            >
              &larr; Prev
            </button>
            <span className="hidden sm:inline opacity-55">
              Arrow keys &middot; Esc to close
            </span>
            <button
              type="button"
              onClick={() => stepLightbox(1)}
              className="min-h-[44px] px-4 border border-[#f2ede0]/25 hover:border-[#f2ede0] transition-colors"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
