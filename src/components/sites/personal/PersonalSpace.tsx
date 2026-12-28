"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type TabKey = "archivio" | "notes" | "books" | "music";

interface BookItem {
  id: string;
  title: string;
  author: string;
  status: string;
  note: string;
}

interface TrackItem {
  id: string;
  title: string;
  artist: string;
  duration: string;
  youtubeId?: string;
}

interface NoteItem {
  id: string;
  date: string;
  title: string;
  body: string;
}

// Placeholder lists — replace anytime with your real personal notes, books & tracks.
const PERSONAL_NOTES: NoteItem[] = [
  { id: "01", date: "Dec 2026", title: "Note 01", body: "Write a short personal note here." },
  { id: "02", date: "Dec 2026", title: "Note 02", body: "A quiet thought, memory, or fragment worth keeping." },
];

const BOOKS: BookItem[] = [
  { id: "01", title: "Add your current read", author: "Author Name", status: "Reading", note: "Replace with the book you are currently reading and a short note." },
  { id: "02", title: "Favorite fiction title", author: "Author Name", status: "Finished", note: "A novel or piece of fiction that left a lasting impression." },
  { id: "03", title: "A book that stayed", author: "Author Name", status: "Finished", note: "Essays, biography, or a book whose perspective stayed with you." },
  { id: "04", title: "Next on the list", author: "Author Name", status: "Queued", note: "The next book waiting on your reading list." },
];

const TRACKS: TrackItem[] = [
  { id: "01", title: "Graduation Song", artist: "Murphy Radio", duration: "4:12", youtubeId: "LM9Ron2I4h0" },
  { id: "02", title: "Track 02 · Morning Coffee", artist: "Replace with artist", duration: "4:10" },
  { id: "03", title: "Track 03 · Rainy Drive", artist: "Replace with artist", duration: "3:56" },
  { id: "04", title: "Track 04 · On Repeat", artist: "Replace with artist", duration: "3:18" },
];

const PERSONAL_PHOTOS = [
  { id: "01", src: "/images/personal/moment-02.jpg", alt: "Blue Doors coffee shop entrance glowing at night" },
  { id: "02", src: "/images/personal/moment-08.jpg", alt: "Misty hillside village and mountain peaks under pale white sky" },
  { id: "03", src: "/images/personal/childhood-03.jpg", alt: "Two kids sitting on the bed with palms pressed together" },
  { id: "04", src: "/images/personal/garden-01.jpg", alt: "Sunlit purple bougainvillea flowers and variegated green leaves" },
  { id: "05", src: "/images/personal/moment-06.jpg", alt: "Stasiun LRT Kuningan wayfinding sign at night" },
  { id: "06", src: "/images/personal/stage-01.jpg", alt: "Black and white live concert stage moment" },
  { id: "07", src: "/images/personal/childhood-01.jpg", alt: "Early childhood portrait sitting in a white outfit" },
  { id: "08", src: "/images/personal/moment-04.jpg", alt: "Concrete rooftop structure with steel canopy and utility wires" },
  { id: "09", src: "/images/personal/coast-01.jpg", alt: "Silhouette facing the ocean under a warm pale sky" },
  { id: "10", src: "/images/personal/childhood-05.jpg", alt: "Childhood photo standing on the bed in a white outfit while smiling" },
  { id: "11", src: "/images/personal/moment-07.jpg", alt: "Night traffic with glowing red motorcycle taillights beneath a streetlight" },
  { id: "12", src: "/images/portfolio/photography/photo-10.webp", alt: "Crowd gathered in a courtyard watching a live band performance at night" },
  { id: "13", src: "/images/personal/moment-03.jpg", alt: "Portrait between mossy green forest rocks wearing a blue vest" },
  { id: "14", src: "/images/personal/childhood-02.jpg", alt: "Childhood visit standing by the fence at a bird enclosure" },
  { id: "15", src: "/images/personal/moment-05.jpg", alt: "Black and white portrait seated beside a window in a concrete cafe" },
  { id: "16", src: "/images/personal/childhood-04.jpg", alt: "Childhood snapshot sharing a drink carton with a sibling" },
  { id: "17", src: "/images/personal/moment-01.jpg", alt: "Overhead view of a packed crowd watching a live band performance" },
];

const TABS: { key: TabKey; label: string }[] = [
  { key: "archivio", label: "archive" },
  { key: "notes", label: "notes" },
  { key: "books", label: "books" },
  { key: "music", label: "music" },
];

export function PersonalSpace() {
  const [tab, setTab] = useState<TabKey>("archivio");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [noteIdx, setNoteIdx] = useState(0);
  const [bookIdx, setBookIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef({ current: 0, target: 0 });
  const lightboxOpenRef = useRef(false);
  const hoveredTrackRef = useRef(false);
  const touchingRef = useRef(false);
  const didSwipeRef = useRef(false);
  const lightboxTouchRef = useRef<{ startX: number; moved: boolean }>({ startX: 0, moved: false });

  useEffect(() => {
    lightboxOpenRef.current = lightboxIdx !== null;
  }, [lightboxIdx]);

  const count = PERSONAL_PHOTOS.length;
  const currentNote = PERSONAL_NOTES[noteIdx] ?? PERSONAL_NOTES[0];
  const currentBook = BOOKS[bookIdx] ?? BOOKS[0];
  const currentTrack = TRACKS[trackIdx] ?? TRACKS[0];

  // Infinite horizontal loop with slow ambient auto-drift, wheel scroll & touch swipe
  useEffect(() => {
    if (tab !== "archivio") return;
    const stage = stageRef.current;
    const track = trackRef.current;
    const firstSet = setRef.current;
    if (!stage || !track || !firstSet) return;

    const pos = scrollPosRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const driftSpeed = reduceMotion ? 0 : 0.35;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyTransform = () => {
      const setWidth = firstSet.offsetWidth;
      if (setWidth <= 0) return false;
      const wrapped = ((pos.current % setWidth) + setWidth) % setWidth;
      track.style.transform = `translate3d(${-wrapped}px, 0, 0)`;
      return true;
    };

    const render = (now: number) => {
      const dt = Math.min(32, now - lastTime);
      lastTime = now;

      if (driftSpeed > 0 && !lightboxOpenRef.current && !hoveredTrackRef.current && !touchingRef.current) {
        pos.target += driftSpeed * (dt / 16.67);
      }

      const diff = pos.target - pos.current;
      pos.current += Math.abs(diff) < 0.08 ? diff : diff * 0.12;
      applyTransform();

      rafId = requestAnimationFrame(render);
    };

    applyTransform();
    rafId = requestAnimationFrame(render);

    const onWheel = (e: WheelEvent) => {
      if (lightboxOpenRef.current) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      pos.target += delta;
    };

    let touchLastX = 0;
    let touchLastY = 0;
    let touchMoved = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (lightboxOpenRef.current || e.touches.length !== 1) return;
      touchingRef.current = true;
      touchLastX = e.touches[0].clientX;
      touchLastY = e.touches[0].clientY;
      touchMoved = 0;
      didSwipeRef.current = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (lightboxOpenRef.current || e.touches.length !== 1) return;
      e.preventDefault();
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      const dx = touchLastX - x;
      const dy = touchLastY - y;
      touchLastX = x;
      touchLastY = y;
      const delta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
      touchMoved += Math.abs(delta);
      if (touchMoved > 8) didSwipeRef.current = true;
      pos.target += delta * 1.15;
    };

    const onTouchEnd = () => {
      touchingRef.current = false;
      if (touchMoved > 8) {
        window.setTimeout(() => {
          didSwipeRef.current = false;
        }, 0);
      }
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: false });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    stage.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      stage.removeEventListener("touchcancel", onTouchEnd);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [tab]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx !== null) {
        if (e.key === "Escape") setLightboxIdx(null);
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          setLightboxIdx((i) => (i === null ? null : (i + 1) % count));
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          setLightboxIdx((i) => (i === null ? null : (i - 1 + count) % count));
        }
        return;
      }
      if (e.key === "Escape" && tab !== "archivio") {
        setTab("archivio");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count, lightboxIdx, tab]);

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] overflow-hidden bg-[#ffffff] text-[#111111] flex flex-col">
      {/* Quiet lowercase nav: locked in one exact spot below the center line across all tabs */}
      <header className="fixed inset-x-0 top-[calc(50%+56px)] sm:top-[calc(50%+64px)] md:top-[calc(50%+72px)] z-30 flex items-center justify-center pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-6 sm:gap-8 text-[12px] tracking-[0.01em]">
          {TABS.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`transition-colors duration-200 ${
                  active
                    ? "text-[#111111]"
                    : "text-[#111111]/32 hover:text-[#111111]/70"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main viewport stage */}
      <main className="relative flex-1 min-h-0 w-full overflow-hidden">
        {/* ================= TAB A: ARCHIVIO ================= */}
        {tab === "archivio" && (
          <section
            ref={stageRef}
            key="archivio"
            className="tab-panel-enter absolute inset-0 overflow-hidden flex items-center touch-none select-none"
          >
            {/* Infinite horizontal scrolling proof track (3 seamless copies) */}
            <div
              ref={trackRef}
              onMouseEnter={() => {
                hoveredTrackRef.current = true;
              }}
              onMouseLeave={() => {
                hoveredTrackRef.current = false;
              }}
              className="flex flex-nowrap items-center will-change-transform"
            >
              {[0, 1, 2].map((copy) => (
                <div
                  key={copy}
                  ref={copy === 0 ? setRef : undefined}
                  className="flex shrink-0 flex-nowrap items-center gap-2 md:gap-2.5 pr-2 md:pr-2.5"
                >
                  {PERSONAL_PHOTOS.map((plate, idx) => (
                    <button
                      key={`${copy}-${plate.id}`}
                      type="button"
                      onClick={() => {
                        if (didSwipeRef.current) return;
                        setLightboxIdx(idx);
                      }}
                      aria-label={`Open frame ${plate.id} fullscreen`}
                      className="relative shrink-0 w-[104px] sm:w-[124px] md:w-[143px] aspect-[4/3] bg-[#f4f4f4] overflow-hidden cursor-zoom-in"
                    >
                      <Image
                        src={plate.src}
                        alt={plate.alt}
                        fill
                        unoptimized
                        className="object-cover object-center grayscale contrast-[1.06] brightness-[0.98] transition-[filter] duration-300 ease-out hover:grayscale-0 hover:contrast-100 hover:brightness-100"
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= TAB B / C / D: SHARED QUIET LAYOUT ================= */}
        {tab === "notes" && (
          <section
            key="notes"
            className="tab-panel-enter absolute inset-x-0 top-0 bottom-[calc(50%-36px)] sm:bottom-[calc(50%-44px)] md:bottom-[calc(50%-52px)] overflow-y-auto px-6 md:px-10 py-8 flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="w-full max-w-[920px] mx-auto mt-auto flex flex-col gap-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[28px] md:text-[32px] font-normal leading-none tracking-[-0.03em] text-[#111111]">
                  notes
                </h2>
                <span className="text-[11px] text-[#111111]/40">personal notes</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-12 items-start">
                <ul className="space-y-0.5 text-[12px]">
                  {PERSONAL_NOTES.map((n, idx) => (
                    <li key={n.id}>
                      <button
                        type="button"
                        onClick={() => setNoteIdx(idx)}
                        className={`w-full py-1.5 flex items-baseline justify-between gap-3 text-left transition-colors ${
                          idx === noteIdx ? "text-[#111111]" : "text-[#111111]/35 hover:text-[#111111]/70"
                        }`}
                      >
                        <span className="truncate">{n.title}</span>
                        <span className="shrink-0 text-[11px] tabular-nums text-[#111111]/35">{n.date}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <article className="flex items-start gap-5 max-w-[520px]">
                  <div
                    aria-hidden="true"
                    className="shrink-0 w-[64px] h-[64px] rounded-[2px] border border-[#111111]/12 bg-[#fafafa] p-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <span className="block h-[1px] w-full bg-[#111111]/18" />
                      <span className="block h-[1px] w-4/5 bg-[#111111]/12" />
                      <span className="block h-[1px] w-full bg-[#111111]/12" />
                      <span className="block h-[1px] w-3/5 bg-[#111111]/12" />
                    </div>
                    <span className="text-[8px] tabular-nums text-[#111111]/30">{currentNote.id}</span>
                  </div>

                  <div className="space-y-2 min-w-0">
                    <p className="text-[11px] tabular-nums text-[#111111]/40">
                      {currentNote.id} · {currentNote.date}
                    </p>
                    <h3 className="text-[22px] md:text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-[#111111]">
                      {currentNote.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.65] text-[#111111]/65 pt-1">
                      {currentNote.body}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>
        )}

        {tab === "books" && (
          <section
            key="books"
            className="tab-panel-enter absolute inset-x-0 top-0 bottom-[calc(50%-36px)] sm:bottom-[calc(50%-44px)] md:bottom-[calc(50%-52px)] overflow-y-auto px-6 md:px-10 py-8 flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="w-full max-w-[920px] mx-auto mt-auto flex flex-col gap-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[28px] md:text-[32px] font-normal leading-none tracking-[-0.03em] text-[#111111]">
                  books
                </h2>
                <span className="text-[11px] text-[#111111]/40">reading shelf</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-12 items-start">
                <ul className="space-y-0.5 text-[12px]">
                  {BOOKS.map((b, idx) => (
                    <li key={b.id}>
                      <button
                        type="button"
                        onClick={() => setBookIdx(idx)}
                        className={`w-full py-1.5 flex items-baseline justify-between gap-3 text-left transition-colors ${
                          idx === bookIdx ? "text-[#111111]" : "text-[#111111]/35 hover:text-[#111111]/70"
                        }`}
                      >
                        <span className="truncate">{b.title}</span>
                        <span className="shrink-0 text-[11px] tabular-nums text-[#111111]/35">{b.id}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <article className="flex items-start gap-5 max-w-[520px]">
                  <div
                    aria-hidden="true"
                    className="shrink-0 w-[64px] h-[64px] flex items-center justify-center"
                  >
                    <div className="w-[46px] h-[62px] rounded-[2px] border border-[#111111]/15 bg-[#fafafa] flex overflow-hidden">
                      <span className="w-[7px] h-full border-r border-[#111111]/12 bg-[#111111]/[0.04]" />
                      <div className="flex-1 p-1.5 flex flex-col justify-between">
                        <span className="block h-[1px] w-full bg-[#111111]/18" />
                        <span className="text-[8px] tabular-nums text-[#111111]/30">{currentBook.id}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 min-w-0">
                    <p className="text-[11px] tabular-nums text-[#111111]/40">
                      {currentBook.status.toLowerCase()} · {currentBook.author}
                    </p>
                    <h3 className="text-[22px] md:text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-[#111111]">
                      {currentBook.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.65] text-[#111111]/65 pt-1">
                      {currentBook.note}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>
        )}

        {tab === "music" && (
          <section
            key="music"
            className="tab-panel-enter absolute inset-x-0 top-0 bottom-[calc(50%-36px)] sm:bottom-[calc(50%-44px)] md:bottom-[calc(50%-52px)] overflow-y-auto px-6 md:px-10 py-8 flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="w-full max-w-[920px] mx-auto mt-auto flex flex-col gap-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[28px] md:text-[32px] font-normal leading-none tracking-[-0.03em] text-[#111111]">
                  music
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-12 items-start">
                <ul className="space-y-0.5 text-[12px]">
                  {TRACKS.map((t, idx) => (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setTrackIdx(idx);
                          setPlaying(true);
                        }}
                        className={`w-full py-1.5 flex items-baseline justify-between gap-3 text-left transition-colors ${
                          idx === trackIdx ? "text-[#111111]" : "text-[#111111]/35 hover:text-[#111111]/70"
                        }`}
                      >
                        <span className="truncate">{t.title}</span>
                        <span className="shrink-0 text-[11px] tabular-nums text-[#111111]/35">{t.duration}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <article className="flex items-start gap-5 max-w-[540px]">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause DVD player" : "Play DVD player"}
                    className="shrink-0 w-[108px] h-[84px] flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 128 96"
                      className="w-full h-full overflow-visible"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient id="cartoon-disc" x1="-26" y1="-26" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#a5d8ff" />
                          <stop offset="30%" stopColor="#ffc9e8" />
                          <stop offset="58%" stopColor="#fff3a1" />
                          <stop offset="82%" stopColor="#96f2d7" />
                          <stop offset="100%" stopColor="#b197fc" />
                        </linearGradient>
                      </defs>

                      {/* Chunky cartoon drop shadow */}
                      <polygon
                        points="12,56 64,86 116,56 64,28"
                        fill="#1b2330"
                        opacity="0.12"
                      />

                      {/* Left side chassis face (retro sky-teal) */}
                      <polygon
                        points="10,44 64,72 64,88 10,60"
                        fill="#5db7de"
                        stroke="#1b2330"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />

                      {/* Right side chassis face (chunky warm coral) */}
                      <polygon
                        points="64,72 118,44 118,60 64,88"
                        fill="#ff8a75"
                        stroke="#1b2330"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />

                      {/* Top deck face (buttery cream) */}
                      <polygon
                        points="10,44 64,16 118,44 64,72"
                        fill="#fff8e7"
                        stroke="#1b2330"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />

                      {/* Cartoon glossy shine stripe on left top edge */}
                      <line
                        x1="23"
                        y1="40"
                        x2="42"
                        y2="30"
                        stroke="#ffffff"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />

                      {/* Front chunky round LED + cartoon buttons */}
                      <circle
                        cx="75"
                        cy="74"
                        r="3.2"
                        fill={playing ? "#51cf66" : "#ff6b6b"}
                        stroke="#1b2330"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx="88"
                        cy="67"
                        r="3.4"
                        fill="#ffe066"
                        stroke="#1b2330"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx="100"
                        cy="61"
                        r="3.4"
                        fill="#74c0fc"
                        stroke="#1b2330"
                        strokeWidth="1.6"
                      />

                      {/* Left side speaker grill dashes */}
                      <line x1="22" y1="53" x2="32" y2="58" stroke="#1b2330" strokeWidth="2" strokeLinecap="round" />
                      <line x1="22" y1="58" x2="32" y2="63" stroke="#1b2330" strokeWidth="2" strokeLinecap="round" />

                      {/* Deep disc well */}
                      <ellipse
                        cx="64"
                        cy="44"
                        rx="33"
                        ry="17.5"
                        fill="#2b3648"
                        stroke="#1b2330"
                        strokeWidth="2.2"
                      />

                      {/* Spinning cartoon iridescent DVD disc */}
                      <g transform="translate(64 44) scale(1 0.53)">
                        <g
                          className={playing ? "disc-spin" : ""}
                          style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
                        >
                          <circle
                            cx="0"
                            cy="0"
                            r="26"
                            fill="url(#cartoon-disc)"
                            stroke="#1b2330"
                            strokeWidth="2.2"
                          />
                          {/* Playful glossy cartoon wedges */}
                          <path
                            d="M 0 -24 A 24 24 0 0 1 20 -13 L 0 0 Z"
                            fill="rgba(255,255,255,0.48)"
                          />
                          <path
                            d="M 0 24 A 24 24 0 0 1 -20 13 L 0 0 Z"
                            fill="rgba(255,255,255,0.34)"
                          />
                          <circle
                            cx="0"
                            cy="0"
                            r="15"
                            stroke="#1b2330"
                            strokeWidth="1.2"
                            strokeOpacity="0.22"
                          />
                          <circle
                            cx="0"
                            cy="0"
                            r="7.5"
                            fill="#fff8e7"
                            stroke="#1b2330"
                            strokeWidth="2"
                          />
                          <circle cx="0" cy="0" r="2.8" fill="#1b2330" />
                        </g>
                      </g>

                      {/* Playful tiny floating music note badge when playing */}
                      {playing && (
                        <g fill="#1b2330" transform="translate(106 10)">
                          <circle cx="3" cy="11" r="2.6" />
                          <circle cx="11" cy="8.5" r="2.6" />
                          <path d="M5.2 11V3.5L13.2 1.2V8.5" stroke="#1b2330" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </g>
                      )}
                    </svg>
                  </button>

                  <div className="space-y-1.5 min-w-0 pt-2">
                    <p className="text-[11px] tabular-nums text-[#111111]/40">
                      {currentTrack.id} · {currentTrack.artist}
                    </p>
                    <h3 className="text-[22px] md:text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-[#111111]">
                      {currentTrack.title}
                    </h3>
                  </div>
                </article>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Hidden YouTube audio player synced to play/pause */}
      {playing && currentTrack.youtubeId && (
        <iframe
          key={currentTrack.youtubeId}
          src={`https://www.youtube.com/embed/${currentTrack.youtubeId}?autoplay=1&loop=1&playlist=${currentTrack.youtubeId}`}
          title={`${currentTrack.artist} - ${currentTrack.title}`}
          allow="autoplay; encrypted-media"
          className="fixed w-[1px] h-[1px] opacity-0 pointer-events-none"
        />
      )}

      {/* Lightbox (minimal: swipe left/right to navigate, tap empty space to close) */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo fullscreen viewer"
          onClick={() => {
            if (lightboxTouchRef.current.moved) return;
            setLightboxIdx(null);
          }}
          onTouchStart={(e) => {
            if (e.touches.length !== 1) return;
            lightboxTouchRef.current = { startX: e.touches[0].clientX, moved: false };
          }}
          onTouchEnd={(e) => {
            if (e.changedTouches.length !== 1) return;
            const dx = lightboxTouchRef.current.startX - e.changedTouches[0].clientX;
            if (Math.abs(dx) > 40) {
              lightboxTouchRef.current.moved = true;
              setLightboxIdx((i) =>
                i === null ? null : dx > 0 ? (i + 1) % count : (i - 1 + count) % count,
              );
              window.setTimeout(() => {
                lightboxTouchRef.current.moved = false;
              }, 0);
            }
          }}
          className="fixed inset-0 z-50 bg-[#ffffff] p-6 md:p-12 flex items-center justify-center touch-pan-y select-none cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={PERSONAL_PHOTOS[lightboxIdx].id}
            src={PERSONAL_PHOTOS[lightboxIdx].src}
            alt={PERSONAL_PHOTOS[lightboxIdx].alt}
            onClick={(e) => e.stopPropagation()}
            className="lightbox-fade-in max-w-[80vw] sm:max-w-[46vw] max-h-[44dvh] w-auto h-auto object-contain cursor-default"
          />
        </div>
      )}
    </div>
  );
}
