"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { JOURNALS } from "@/lib/portfolio-data";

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
}

// Placeholder lists — replace anytime with your real favorite books & tracks.
const BOOKS: BookItem[] = [
  { id: "01", title: "Add your current read", author: "Author Name", status: "Reading", note: "Replace with the book you are currently reading and a short note." },
  { id: "02", title: "Favorite fiction title", author: "Author Name", status: "Finished", note: "A novel or piece of fiction that left a lasting impression." },
  { id: "03", title: "A book that stayed", author: "Author Name", status: "Finished", note: "Essays, biography, or a book whose perspective stayed with you." },
  { id: "04", title: "Next on the list", author: "Author Name", status: "Queued", note: "The next book waiting on your reading list." },
];

const TRACKS: TrackItem[] = [
  { id: "01", title: "Track 01 · Late Night", artist: "Replace with artist", duration: "3:42" },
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

const TABS: { key: TabKey; code: string; label: string }[] = [
  { key: "archivio", code: "A", label: "ARCHIVE" },
  { key: "notes", code: "B", label: "NOTES" },
  { key: "books", code: "C", label: "BOOKS" },
  { key: "music", code: "D", label: "MUSIC" },
];

export function PersonalSpace() {
  const [tab, setTab] = useState<TabKey>("archivio");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [journalIdx, setJournalIdx] = useState(0);
  const [bookIdx, setBookIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef({ current: 0, target: 0 });
  const lightboxOpenRef = useRef(false);
  const didSwipeRef = useRef(false);

  useEffect(() => {
    lightboxOpenRef.current = lightboxIdx !== null;
  }, [lightboxIdx]);

  const count = PERSONAL_PHOTOS.length;
  const currentJournal = JOURNALS[journalIdx] ?? JOURNALS[0];
  const currentBook = BOOKS[bookIdx] ?? BOOKS[0];
  const currentTrack = TRACKS[trackIdx] ?? TRACKS[0];

  // Infinite horizontal loop driven by vertical/horizontal wheel scroll
  useEffect(() => {
    if (tab !== "archivio") return;
    const stage = stageRef.current;
    const track = trackRef.current;
    const firstSet = setRef.current;
    if (!stage || !track || !firstSet) return;

    const pos = scrollPosRef.current;
    let rafId: number | null = null;

    const applyTransform = () => {
      const setWidth = firstSet.offsetWidth;
      if (setWidth <= 0) return false;
      const wrapped = ((pos.current % setWidth) + setWidth) % setWidth;
      track.style.transform = `translate3d(${-wrapped}px, 0, 0)`;
      return true;
    };

    const render = () => {
      const diff = pos.target - pos.current;
      pos.current += Math.abs(diff) < 0.1 ? diff : diff * 0.12;
      if (!applyTransform()) {
        rafId = null;
        return;
      }

      if (Math.abs(pos.target - pos.current) >= 0.1) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    applyTransform();

    const onWheel = (e: WheelEvent) => {
      if (lightboxOpenRef.current) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      pos.target += delta;
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    let touchLastX = 0;
    let touchLastY = 0;
    let touchMoved = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (lightboxOpenRef.current || e.touches.length !== 1) return;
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
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onTouchEnd = () => {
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
      {/* Top editorial micro bar */}
      <header className="shrink-0 h-[52px] px-6 md:px-10 flex items-center justify-center">
        <nav className="flex items-center gap-2 sm:gap-4 font-mono text-[9.5px] sm:text-[10px] tracking-[0.06em]">
          {TABS.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`px-1.5 py-0.5 transition-colors duration-150 ${
                  active
                    ? "bg-[#111111] text-[#ffffff]"
                    : "text-[#111111]/60 hover:text-[#111111]"
                }`}
              >
                ({item.code}) {item.label}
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
            <div ref={trackRef} className="flex flex-nowrap items-center will-change-transform">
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

        {/* ================= TAB B: NOTES ================= */}
        {tab === "notes" && (
          <section
            key="notes"
            className="tab-panel-enter absolute inset-0 overflow-y-auto px-6 md:px-10 py-6 md:py-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
            <h2 className="font-serif text-[clamp(44px,6.5vw,76px)] font-normal leading-[0.92] tracking-[-0.04em]">
              Notes
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-8 md:gap-12 items-start">
              <ul className="font-mono text-[10.5px]">
                {JOURNALS.map((j, idx) => (
                  <li key={j.num}>
                    <button
                      type="button"
                      onClick={() => setJournalIdx(idx)}
                      className={`w-full py-3 text-left transition-colors ${
                        idx === journalIdx ? "text-[#111111] font-medium" : "text-[#111111]/55 hover:text-[#111111]"
                      }`}
                    >
                      <span className="block text-[9px] opacity-60 tabular-nums">{j.date}</span>
                      <span className="block mt-0.5 leading-[1.4]">{j.title}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <article className="space-y-4 max-w-[640px]">
                <p className="font-mono text-[9.5px] tracking-[0.08em] text-[#111111]/55 uppercase tabular-nums">
                  {currentJournal.num} · {currentJournal.date} · {currentJournal.readTime}
                </p>
                <h3 className="font-serif text-[clamp(24px,2.8vw,34px)] font-normal leading-[1.15] tracking-[-0.02em]">
                  {currentJournal.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#111111]/70">
                  {currentJournal.summary}
                </p>
                <div className="relative w-full aspect-[16/9] bg-[#fafafa]">
                  <Image
                    src={currentJournal.image}
                    alt={currentJournal.title}
                    fill
                    unoptimized
                    className="object-contain p-3"
                  />
                </div>
              </article>
            </div>
          </div>
          </section>
        )}

        {/* ================= TAB C: BOOKS ================= */}
        {tab === "books" && (
          <section
            key="books"
            className="tab-panel-enter absolute inset-0 overflow-y-auto px-6 md:px-10 py-6 md:py-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-[clamp(44px,6.5vw,76px)] font-normal leading-[0.92] tracking-[-0.04em]">
                Books
              </h2>
              <span className="font-mono text-[9.5px] tracking-[0.08em] text-[#111111]/45 uppercase pb-2">
                Placeholder shelf
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-8 md:gap-12 items-start">
              <ul className="font-mono text-[10.5px]">
                {BOOKS.map((b, idx) => (
                  <li key={b.id}>
                    <button
                      type="button"
                      onClick={() => setBookIdx(idx)}
                      className={`w-full py-3 flex items-center justify-between gap-3 text-left transition-colors ${
                        idx === bookIdx ? "text-[#111111] font-medium" : "text-[#111111]/55 hover:text-[#111111]"
                      }`}
                    >
                      <span className="truncate">{b.title}</span>
                      <span className="tabular-nums opacity-50">{b.id}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5 max-w-[480px]">
                <p className="font-mono text-[9.5px] tracking-[0.08em] text-[#111111]/55 uppercase">
                  {currentBook.status}
                </p>
                <h3 className="font-serif text-[30px] font-normal leading-[1.15]">
                  {currentBook.title}
                </h3>
                <p className="text-[13px] text-[#111111]/55">{currentBook.author}</p>
                <p className="text-[14px] leading-[1.7] text-[#111111]/70 pt-2">
                  {currentBook.note}
                </p>
              </div>
            </div>
          </div>
          </section>
        )}

        {/* ================= TAB D: MUSIC ================= */}
        {tab === "music" && (
          <section
            key="music"
            className="tab-panel-enter absolute inset-0 overflow-y-auto px-6 md:px-10 py-6 md:py-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-[clamp(44px,6.5vw,76px)] font-normal leading-[0.92] tracking-[-0.04em]">
                Music
              </h2>
              <span className="font-mono text-[9.5px] tracking-[0.08em] text-[#111111]/45 uppercase pb-2">
                Placeholder rotation
              </span>
            </div>

            <div className="max-w-[680px] space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4">
                <div>
                  <p className="font-mono text-[9.5px] tracking-[0.08em] text-[#111111]/55 uppercase">
                    {playing ? "PLAYING (VISUAL)" : "PAUSED"} · {currentTrack.id}
                  </p>
                  <h3 className="font-serif text-[26px] font-normal mt-0.5">
                    {currentTrack.title}
                  </h3>
                  <p className="text-[13px] text-[#111111]/55">{currentTrack.artist}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="font-mono text-[10px] tracking-[0.08em] px-3 py-1.5 border border-[#111111]/25 hover:bg-[#111111] hover:text-[#ffffff] transition-colors"
                >
                  {playing ? "PAUSE" : "PLAY"}
                </button>
              </div>

              <ul className="font-mono text-[11px]">
                {TRACKS.map((t, idx) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setTrackIdx(idx);
                        setPlaying(true);
                      }}
                      className={`w-full py-2.5 flex items-center justify-between text-left transition-colors ${
                        idx === trackIdx ? "text-[#111111] font-medium" : "text-[#111111]/55 hover:text-[#111111]"
                      }`}
                    >
                      <span>
                        <span className="tabular-nums mr-3 opacity-50">{t.id}</span>
                        {t.title}
                      </span>
                      <span className="tabular-nums opacity-55">{t.duration}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </section>
        )}
      </main>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo fullscreen viewer"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-[#ffffff] text-[#111111] p-6 md:p-10 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.06em]" onClick={(e) => e.stopPropagation()}>
            <span className="tabular-nums text-[#111111]/70">
              FRAME {PERSONAL_PHOTOS[lightboxIdx].id} / {String(count).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="px-2 py-0.5 bg-[#111111] text-[#ffffff] hover:opacity-80 transition-opacity"
            >
              CLOSE
            </button>
          </div>

          <div className="relative flex-1 my-6" onClick={(e) => e.stopPropagation()}>
            <Image
              src={PERSONAL_PHOTOS[lightboxIdx].src}
              alt={PERSONAL_PHOTOS[lightboxIdx].alt}
              fill
              unoptimized
              className="object-contain"
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.06em]" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxIdx((i) => (i === null ? null : (i - 1 + count) % count))}
              className="text-[#111111]/70 hover:text-[#111111] transition-colors"
            >
              &larr; PREV
            </button>
            <button
              type="button"
              onClick={() => setLightboxIdx((i) => (i === null ? null : (i + 1) % count))}
              className="text-[#111111]/70 hover:text-[#111111] transition-colors"
            >
              NEXT &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
