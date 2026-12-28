"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type TabKey = "archivio" | "movies" | "books" | "music";

interface BookItem {
  id: string;
  title: string;
  author: string;
  status: string;
  cover?: string;
  note: string;
}

interface TimedLyric {
  time: number;
  text: string;
}

interface TrackItem {
  id: string;
  title: string;
  artist: string;
  duration: string;
  youtubeId?: string;
  timedLyrics?: TimedLyric[];
  note?: string;
  noteImages?: [string, string];
}

interface MovieItem {
  id: string;
  year: string;
  title: string;
  director: string;
  image?: string;
  note: string;
}

// Placeholder lists — replace anytime with your real movies, books & tracks.
const MOVIES: MovieItem[] = [
  {
    id: "01",
    year: "2023",
    title: "Jatuh Cinta Seperti Di Film-Film",
    director: "Yandy Laurens",
    image: "/images/personal/movie-01.jpg",
    note: "A quiet, funny, painfully honest film about grief, second chances, and how real love rarely follows a clean screenplay. The decision to shoot in black and white makes every ordinary conversation—holding flowers, walking through empty corridors, learning to smile again—feel intimate without forcing sentimentality.",
  },
  {
    id: "02",
    year: "2010",
    title: "Solanin",
    director: "Takahiro Miki",
    image: "/images/personal/movie-02.jpg",
    note: "Standing on a quiet riverbank in your twenties, unsure whether to chase the thing you love or settle into a safer routine—Solanin captures that exact hesitation without dressing it up. When loss interrupts the ordinary, the film stays gentle, trusting silence and one final song to carry everything words can't.",
  },
  {
    id: "03",
    year: "2022",
    title: "The Last 10 Years",
    director: "Michihito Fujii",
    image: "/images/personal/movie-03.jpg",
    note: "It would have been easy for this story to drown in melodrama, yet it quietly chooses small seasons instead—rain under clear umbrellas, cherry blossoms returning without asking permission, and ordinary afternoons made heavier by knowing they are numbered. It stays with you long after the credits because it makes time feel painfully visible.",
  },
];

const BOOKS: BookItem[] = [
  {
    id: "01",
    title: "Norwegian Wood",
    author: "Haruki Murakami",
    status: "Finished",
    cover: "/images/personal/book-01.jpg",
    note: "A quiet coming-of-age novel steeped in memory, grief, and late-sixties Tokyo rain. Less about plot than the people who linger in your head long after you leave them behind.",
  },
  {
    id: "02",
    title: "Kafka on the Shore",
    author: "Haruki Murakami",
    status: "Finished",
    cover: "/images/personal/book-02.jpg",
    note: "Two strangers wandering through parallel mysteries, talking cats, libraries, and rainstorms. Dreamlike and strange, yet grounded by loneliness and the search for a place to belong.",
  },
  {
    id: "03",
    title: "Kios Pasar Sore dan Cerita Orang-Orang Biasa Lainnya",
    author: "Reda Gaudiamo",
    status: "Finished",
    cover: "/images/personal/book-03.png",
    note: "Small, warm short stories about ordinary people crossing paths in everyday corners of Indonesia—written with gentle observation and zero rush.",
  },
  {
    id: "04",
    title: "Hari Ini Aku Datang Kembali ke Toko Buku Kobayashi",
    author: "Tetsuya Kawakami",
    status: "Finished",
    cover: "/images/personal/book-04.jpg",
    note: "An affectionate portrait of an independent bookshop and the quiet rituals that keep readers coming back to the same shelves.",
  },
  {
    id: "05",
    title: "Bonsai & Kehidupan Pribadi Pepohonan",
    author: "Alejandro Zambra",
    status: "Finished",
    cover: "/images/personal/book-05.jpg",
    note: "Two brief, crystalline novellas about love, solitude, and caring for living things while waiting through uncertain nights.",
  },
  {
    id: "06",
    title: "Mirai",
    author: "Mamoru Hosoda",
    status: "Finished",
    cover: "/images/personal/book-06.jpg",
    note: "A tender family story told through a young boy jealous of his newborn sister, weaving childhood imagination with the quiet weight of family history.",
  },
  {
    id: "07",
    title: "Seorang Pria yang Melalui Duka dengan Mencuci Piring",
    author: "dr. Andreas Kurniawan, Sp.KJ",
    status: "Finished",
    cover: "/images/personal/book-07.png",
    note: "Grounded, honest reflections on carrying grief one ordinary chore at a time—reminding you that healing rarely looks neat or heroic.",
  },
];

const TRACKS: TrackItem[] = [
  {
    id: "01",
    title: "Graduation Song",
    artist: "Murphy Radio",
    duration: "5:36",
    youtubeId: "LM9Ron2I4h0",
    noteImages: ["/images/personal/coast-01.jpg", "/images/personal/moment-08.jpg"],
    note:
      "Most songs about leaving feel too neat, as if every goodbye comes wrapped in a speech. This one doesn't bother trying to summarize anything. It builds slowly on clean guitars, leaves plenty of room to breathe, and waits until the very end to say the only thing that actually matters.\n\nStanding in front of the ocean gives you the same kind of perspective. Nothing rushes out there, and nothing stops either. The tide keeps folding back in whether you are ready to turn around or not.\n\nWhenever this track plays, I think about how fast ordinary seasons turn into memories you only recognize afterward. A classroom, a noisy table, a ride home with friends who didn't know they were about to scatter into different cities.\n\nLooking back from higher ground, the roads you walked stop looking like separate detours. The fog clears just enough to show the whole hillside, and you realize how much distance you covered without keeping score.\n\nIf you ever press play on this at the wrong hour, let it run all the way past the quiet parts. Some songs are meant to hold a chapter open for five more minutes before you close it.",
    timedLyrics: [
      { time: 221.8, text: "How can we get through it all?" },
      { time: 226.8, text: "With a long enough time" },
      { time: 230.8, text: "No one can refuse a separation" },
      { time: 236.8, text: "And whatever will happen now or hereafter," },
      { time: 241.8, text: "Don't close your eyes!" },
      { time: 252.8, text: "" },
    ],
  },
  {
    id: "02",
    title: "Never Meant",
    artist: "American Football",
    duration: "4:29",
    youtubeId: "_NfnXdXpjL0",
    noteImages: ["/images/personal/moment-04.jpg", "/images/personal/childhood-04.jpg"],
    note:
      "It takes less than two seconds for that guitar riff to tell you what kind of evening it is. Warm, slightly crooked, unhurried—like late afternoon sun hitting concrete walls and tangled overhead wires after everyone else has already gone inside.\n\nThere is something deeply honest about admitting a moment didn't turn out the way you pictured it, without trying to blame anyone for it. Just acknowledging that both people were young, tired, and doing their best with what they knew.\n\nOlder photographs have that exact same gentleness. The colors are a little faded, the framing isn't straight, and nobody was posing for a camera. Two kids sharing a drink carton on a plain floor somehow explain nostalgia better than any long paragraph.\n\nYou grow up thinking closure has to be dramatic, when most of the time it is just quietly packing up the things you promised not to forget and leaving the door half-shut behind you.\n\nStill, it is nice that a song recorded in a quiet bedroom decades ago can still sit right beside an ordinary Indonesian afternoon and feel completely at home.",
  },
  {
    id: "03",
    title: "Solanin",
    artist: "ASIAN KUNG-FU GENERATION",
    duration: "4:35",
    youtubeId: "xZD1B1TskXs",
    noteImages: ["/images/portfolio/photography/photo-10.webp", "/images/personal/moment-05.jpg"],
    note:
      "Solanin always felt less like a rock single and more like turning twenty without a map. It sits in that strange pause between wanting to stay in the small, comfortable life you built and knowing that staying too long slowly turns everything sour.\n\nA packed courtyard gig at night captures that tension better than anything. Everyone crammed together under porch lights, phones raised, shouting along to chords that sound like freedom for three or four minutes before Monday comes back.\n\nEven if you could walk back into the room you rented years ago, someone else lives there now. The street outside changed its signs, the people you argued with moved on, and the version of you who lived there doesn't exist anymore.\n\nSitting by a café window in black and white, you stop asking what would have happened if you took a different turn. You just sip whatever is in front of you and appreciate that you made it through that season intact.\n\nSaying goodbye isn't always bitter. Sometimes it is just a quiet promise that you will find a way to keep going, and trust that they will manage just fine too.",
  },
  {
    id: "04",
    title: "another night awake with you on my mind.",
    artist: "eleventwelfth",
    duration: "4:07",
    youtubeId: "dxUFzC0CRyI",
    noteImages: ["/images/personal/moment-02.jpg", "/images/personal/moment-07.jpg"],
    note:
      "Some songs only work after midnight, when your body is tired enough to sleep but your brain refuses to shut down. Everything feels twice as loud in a dark room, especially the thoughts you managed to keep busy during the day.\n\nA small coffee shop still glowing blue against a quiet street always feels like a refuge on nights like that. Just warm light behind scratched glass, a few empty chairs, and the comfort of knowing you are not the only person still awake.\n\nThe hard part about missing someone at 2 a.m. isn't the loneliness itself—it's how easily ordinary memories rearrange themselves until every small detail seems to lead back to the same name.\n\nDriving or riding home through red taillights stretched down a wet road helps clear some of the noise. You don't actually solve anything before sunrise, you just wait the night out until the sky turns pale again.\n\nAnd by morning, the heaviness thins just enough to get through the day—even if you know the same track will probably be waiting when the lights go off again tonight.",
  },
  {
    id: "05",
    title: "A Sorrowful Reunion",
    artist: "Reality Club",
    duration: "4:20",
    youtubeId: "zCxRCfUeAiI",
    noteImages: ["/images/personal/stage-01.jpg", "/images/personal/moment-01.jpg"],
    note:
      "Meeting someone again after a long stretch of silence is stranger than never seeing them at all. You remember every small habit they used to have, while knowing that the years in between have quietly rewritten both of you.\n\nLive music always brings that contrast out in sharp relief. A smiling face caught in black and white, hundreds of lights pulsing around a stage, and a crowd pressing close while your own head stays miles away.\n\nThere is a particular ache in realizing you can still sit across from someone, laugh at the same old jokes, and yet feel the invisible glass separating who you were then from who you are standing in front of now.\n\nViewed from above, a packed venue looks like one single moving sea of people. You forget how many private conversations and unfinished histories are packed underneath the same spotlight.\n\nNot every reunion has to end in a neat reconciliation. Sometimes the kindest thing is just letting the moment be bittersweet, smiling once more for the memory, and walking back into the crowd.",
  },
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
  { key: "movies", label: "movies" },
  { key: "books", label: "books" },
  { key: "music", label: "music" },
];

function parseDuration(mmss: string): number {
  const [m, s] = mmss.split(":").map(Number);
  return (m || 0) * 60 + (s || 0);
}

function formatTime(sec: number): string {
  const total = Math.max(0, Math.floor(sec));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function PersonalSpace() {
  const [tab, setTab] = useState<TabKey>("archivio");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [movieIdx, setMovieIdx] = useState(0);
  const [bookIdx, setBookIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [embedStart, setEmbedStart] = useState(0);

  const stageRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const ytIframeRef = useRef<HTMLIFrameElement>(null);
  const elapsedRef = useRef(0);
  const baseElapsedRef = useRef(0);
  const startedAtRef = useRef(0);
  const scrubbingRef = useRef(false);
  const scrollPosRef = useRef({ current: 0, target: 0 });
  const lightboxOpenRef = useRef(false);
  const hoveredTrackRef = useRef(false);
  const touchingRef = useRef(false);
  const didSwipeRef = useRef(false);
  const lightboxTouchRef = useRef<{ startX: number; moved: boolean }>({ startX: 0, moved: false });
  const itemSwipeRef = useRef<number>(0);

  useEffect(() => {
    lightboxOpenRef.current = lightboxIdx !== null;
  }, [lightboxIdx]);

  const count = PERSONAL_PHOTOS.length;
  const currentMovie = MOVIES[movieIdx] ?? MOVIES[0];
  const currentBook = BOOKS[bookIdx] ?? BOOKS[0];
  const currentTrack = TRACKS[trackIdx] ?? TRACKS[0];
  const trackDurationSec = parseDuration(currentTrack.duration);
  const progressPct = trackDurationSec > 0 ? Math.min(100, (elapsed / trackDurationSec) * 100) : 0;

  const activeLyric =
    playing && currentTrack.timedLyrics
      ? currentTrack.timedLyrics.reduce<string>((acc, line) => (elapsed >= line.time ? line.text : acc), "")
      : "";

  // Track elapsed playback time (persists across pause/resume & seek)
  useEffect(() => {
    if (!playing) return;
    baseElapsedRef.current = elapsedRef.current;
    startedAtRef.current = Date.now();
    const id = window.setInterval(() => {
      if (scrubbingRef.current) return;
      const next =
        (baseElapsedRef.current + (Date.now() - startedAtRef.current) / 1000) %
        Math.max(1, trackDurationSec);
      elapsedRef.current = next;
      setElapsed(next);
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, trackIdx, trackDurationSec]);

  const seekTo = (sec: number, commitEmbed = true) => {
    const clamped = Math.max(0, Math.min(trackDurationSec, sec));
    elapsedRef.current = clamped;
    baseElapsedRef.current = clamped;
    startedAtRef.current = Date.now();
    setElapsed(clamped);
    if (commitEmbed) {
      setEmbedStart(Math.floor(clamped));
      if (ytIframeRef.current?.contentWindow) {
        ytIframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: "seekTo", args: [clamped, true] }),
          "*",
        );
      }
    }
  };

  const togglePlay = () => {
    setPlaying((prev) => {
      if (prev) {
        setEmbedStart(Math.floor(elapsedRef.current));
      }
      return !prev;
    });
  };

  const seekFromClientX = (clientX: number, commitEmbed = true) => {
    const bar = progressBarRef.current;
    if (!bar || trackDurationSec <= 0) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    seekTo(ratio * trackDurationSec, commitEmbed);
  };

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
      {/* Quiet lowercase nav anchored cleanly at bottom center with solid white backing */}
      <header className="fixed inset-x-0 bottom-0 z-30 py-5 md:py-6 bg-[#ffffff] flex items-center justify-center">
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
        {tab === "movies" && (
          <section
            key="movies"
            className="tab-panel-enter absolute inset-0 overflow-y-auto px-6 md:px-10 pt-10 pb-20 flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="w-full max-w-[920px] mx-auto my-auto flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-[290px_1fr] gap-8 md:gap-12 items-start">
                <ul className="hidden md:block md:order-1 space-y-0.5 text-[12px]">
                  {MOVIES.map((m, idx) => (
                    <li key={m.id}>
                      <button
                        type="button"
                        onClick={() => setMovieIdx(idx)}
                        className={`w-full py-1.5 flex items-baseline justify-between gap-3 text-left transition-colors ${
                          idx === movieIdx ? "text-[#111111]" : "text-[#111111]/35 hover:text-[#111111]/70"
                        }`}
                      >
                        <span className="truncate">{m.title}</span>
                        <span className="shrink-0 text-[11px] tabular-nums text-[#111111]/35">{m.year}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                <article
                  key={currentMovie.id}
                  onTouchStart={(e) => {
                    if (e.touches.length === 1) itemSwipeRef.current = e.touches[0].clientX;
                  }}
                  onTouchEnd={(e) => {
                    if (e.changedTouches.length !== 1) return;
                    const dx = itemSwipeRef.current - e.changedTouches[0].clientX;
                    if (Math.abs(dx) > 48) {
                      setMovieIdx((i) =>
                        dx > 0 ? (i + 1) % MOVIES.length : (i - 1 + MOVIES.length) % MOVIES.length,
                      );
                    }
                  }}
                  className="lightbox-fade-in order-1 md:order-2 flex flex-col gap-4 max-w-[520px] touch-pan-y"
                >
                  {currentMovie.image ? (
                    <div className="relative w-full aspect-[19/8] bg-[#f4f4f4] overflow-hidden">
                      <Image
                        src={currentMovie.image}
                        alt={currentMovie.title}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="shrink-0 w-[64px] h-[48px] rounded-[2px] border border-[#111111]/15 bg-[#fafafa] p-1 flex flex-col justify-between"
                    >
                      <div className="flex justify-between">
                        {[0, 1, 2, 3, 4].map((p) => (
                          <span key={p} className="w-[4px] h-[3px] bg-[#111111]/15" />
                        ))}
                      </div>
                      <div className="flex-1 my-1 border border-[#111111]/12 bg-[#111111]/[0.03]" />
                      <div className="flex justify-between">
                        {[0, 1, 2, 3, 4].map((p) => (
                          <span key={p} className="w-[4px] h-[3px] bg-[#111111]/15" />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 min-w-0">
                    <h3 className="text-[22px] md:text-[24px] font-normal leading-[1.2] tracking-[-0.02em] text-[#111111]">
                      {currentMovie.title} <span className="tabular-nums text-[#111111]/45">({currentMovie.year})</span>
                    </h3>
                    <p className="text-[13px] leading-[1.65] text-[#111111]/60 text-justify pt-1">
                      {currentMovie.note}
                    </p>
                    <p className="md:hidden text-[11px] tabular-nums text-[#111111]/35 pt-2">
                      {currentMovie.id} / {String(MOVIES.length).padStart(2, "0")}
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
            className="tab-panel-enter absolute inset-0 overflow-y-auto px-6 md:px-10 pt-10 pb-20 flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="w-full max-w-[920px] mx-auto my-auto flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-[290px_1fr] gap-8 md:gap-12 items-start">
                <ul className="hidden md:block md:order-1 space-y-0.5 text-[12px]">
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

                <article
                  key={currentBook.id}
                  onTouchStart={(e) => {
                    if (e.touches.length === 1) itemSwipeRef.current = e.touches[0].clientX;
                  }}
                  onTouchEnd={(e) => {
                    if (e.changedTouches.length !== 1) return;
                    const dx = itemSwipeRef.current - e.changedTouches[0].clientX;
                    if (Math.abs(dx) > 48) {
                      setBookIdx((i) =>
                        dx > 0 ? (i + 1) % BOOKS.length : (i - 1 + BOOKS.length) % BOOKS.length,
                      );
                    }
                  }}
                  className="lightbox-fade-in order-1 md:order-2 flex items-start gap-6 max-w-[540px] touch-pan-y"
                >
                  {currentBook.cover ? (
                    <div className="relative shrink-0 w-[110px] sm:w-[126px] aspect-[2/3] bg-[#f4f4f4] overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
                      <Image
                        src={currentBook.cover}
                        alt={currentBook.title}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                  ) : (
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
                  )}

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
                    <p className="md:hidden text-[11px] tabular-nums text-[#111111]/35 pt-2">
                      {currentBook.id} / {String(BOOKS.length).padStart(2, "0")}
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
            onTouchStart={(e) => {
              if (e.touches.length === 1) itemSwipeRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (e.changedTouches.length !== 1 || scrubbingRef.current) return;
              const dx = itemSwipeRef.current - e.changedTouches[0].clientX;
              if (Math.abs(dx) > 48) {
                setTrackIdx((i) =>
                  dx > 0 ? (i + 1) % TRACKS.length : (i - 1 + TRACKS.length) % TRACKS.length,
                );
                elapsedRef.current = 0;
                baseElapsedRef.current = 0;
                startedAtRef.current = Date.now();
                setElapsed(0);
                setEmbedStart(0);
              }
            }}
            className="tab-panel-enter absolute inset-0 overflow-y-auto px-6 md:px-10 pt-10 pb-24 flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-y"
          >
            <div className="w-full max-w-[1240px] mx-auto my-auto flex flex-col gap-6">
              <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr_1fr] gap-10 lg:gap-12 items-start">
                {/* Left column: Media player + tracklist underneath (on mobile, tracklist moves to very bottom) */}
                <div className="contents lg:flex lg:flex-col lg:gap-7">
                  <article className="order-1 lg:order-none flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={playing ? "Pause vinyl player" : "Play vinyl player"}
                        className="shrink-0 w-[104px] h-[80px] flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
                      >
                        <svg
                          viewBox="0 0 132 100"
                          className="w-full h-full overflow-visible"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <polygon points="8,56 66,87 124,56 66,27" fill="rgba(20,32,52,0.12)" />
                          <polygon points="8,44 66,74 66,88 8,58" fill="#2d578c" />
                          <polygon points="66,74 124,44 124,58 66,88" fill="#204068" />
                          <polygon points="8,44 66,14 124,44 66,74" fill="#f3efe6" />
                          <circle cx="77" cy="75" r="1.8" fill={playing ? "#68d391" : "#d94f4a"} />
                          <rect x="86" y="67.5" width="7" height="3.2" rx="1.6" fill="#f4b942" transform="rotate(-27 89.5 69)" />
                          <circle cx="105" cy="61" r="2.6" fill="#d9d6cf" />
                          <ellipse cx="58" cy="43" rx="34" ry="18.2" fill="#c9c3b8" />
                          <ellipse cx="58" cy="41.2" rx="34" ry="18.2" fill="#dcd6ca" />
                          <g transform="translate(58 40) scale(1 0.535)">
                            <g
                              className={playing ? "disc-spin" : ""}
                              style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
                            >
                              <circle cx="0" cy="0" r="31" fill="#1e222a" />
                              <circle cx="0" cy="0" r="26" stroke="rgba(255,255,255,0.09)" strokeWidth="0.9" />
                              <circle cx="0" cy="0" r="21" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
                              <circle cx="0" cy="0" r="16" stroke="rgba(255,255,255,0.09)" strokeWidth="0.8" />
                              <path d="M 0 -30 A 30 30 0 0 1 25 -16 L 0 0 Z" fill="rgba(255,255,255,0.09)" />
                              <path d="M 0 30 A 30 30 0 0 1 -25 16 L 0 0 Z" fill="rgba(255,255,255,0.08)" />
                              <circle cx="0" cy="0" r="10.5" fill="#d94f4a" />
                              <path d="M -9 0 A 9 9 0 0 1 9 0 Z" fill="#f4b942" />
                              <circle cx="0" cy="0" r="2.2" fill="#f3efe6" />
                            </g>
                          </g>
                          <ellipse cx="97" cy="34" rx="6.5" ry="3.8" fill="#45566b" />
                          <ellipse cx="97" cy="32.5" rx="5.5" ry="3.1" fill="#c9c3b8" />
                          <g
                            style={{
                              transformOrigin: "97px 32.5px",
                              transform: playing ? "rotate(22deg)" : "rotate(0deg)",
                              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                            }}
                          >
                            <line x1="97" y1="32.5" x2="90" y2="54" stroke="#374352" strokeWidth="2.1" strokeLinecap="round" />
                            <rect x="86.5" y="52.5" width="5.5" height="3.2" rx="0.8" fill="#1e222a" transform="rotate(18 89 54)" />
                          </g>
                        </svg>
                      </button>

                      <div className="space-y-1 min-w-0">
                        <p className="text-[11px] tabular-nums text-[#111111]/40">
                          {currentTrack.id} · {currentTrack.artist}
                        </p>
                        <h3 className="text-[20px] md:text-[22px] font-normal leading-[1.2] tracking-[-0.02em] text-[#111111]">
                          {currentTrack.title}
                        </h3>
                      </div>
                    </div>

                    {/* Play/pause toggle + hairline seekable progress bar */}
                    <div className="flex flex-col gap-1 w-full">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={playing ? "Pause" : "Play"}
                          className="shrink-0 w-6 h-6 rounded-full border border-[#111111]/20 flex items-center justify-center text-[#111111] hover:border-[#111111]/55 transition-colors"
                        >
                          {playing ? (
                            <svg width="8" height="9" viewBox="0 0 8 9" fill="currentColor" aria-hidden="true">
                              <rect x="0" y="0" width="2.5" height="9" rx="0.6" />
                              <rect x="5.5" y="0" width="2.5" height="9" rx="0.6" />
                            </svg>
                          ) : (
                            <svg width="8" height="9" viewBox="0 0 8 9" fill="currentColor" aria-hidden="true" className="translate-x-[0.5px]">
                              <path d="M0.5 0.6L7.6 4.5L0.5 8.4V0.6Z" />
                            </svg>
                          )}
                        </button>

                        <div
                          ref={progressBarRef}
                          role="slider"
                          tabIndex={0}
                          aria-label="Seek track position"
                          aria-valuemin={0}
                          aria-valuemax={trackDurationSec}
                          aria-valuenow={Math.round(elapsed)}
                          onPointerDown={(e) => {
                            scrubbingRef.current = true;
                            e.currentTarget.setPointerCapture(e.pointerId);
                            seekFromClientX(e.clientX, false);
                          }}
                          onPointerMove={(e) => {
                            if (!scrubbingRef.current) return;
                            seekFromClientX(e.clientX, false);
                          }}
                          onPointerUp={(e) => {
                            scrubbingRef.current = false;
                            seekFromClientX(e.clientX, true);
                          }}
                          onPointerCancel={() => {
                            scrubbingRef.current = false;
                            setEmbedStart(Math.floor(elapsedRef.current));
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "ArrowRight") seekTo(elapsed + 5);
                            if (e.key === "ArrowLeft") seekTo(elapsed - 5);
                          }}
                          className="relative flex-1 h-4 flex items-center cursor-pointer touch-none group"
                        >
                          <div className="relative h-[2px] w-full bg-[#111111]/12">
                            <div className="h-full bg-[#111111]" style={{ width: `${progressPct}%` }} />
                            <span
                              style={{ left: `${progressPct}%` }}
                              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#111111] transition-transform duration-150 group-hover:scale-125"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pl-9 flex items-center justify-between text-[10px] tabular-nums text-[#111111]/38">
                        <span>{formatTime(elapsed)}</span>
                        <span>{currentTrack.duration}</span>
                      </div>
                    </div>

                    {activeLyric && (
                      <p
                        key={activeLyric}
                        className="lightbox-fade-in text-[13px] italic leading-[1.5] text-[#111111]/60 min-h-[20px]"
                      >
                        {activeLyric}
                      </p>
                    )}

                    <p className="lg:hidden text-[11px] tabular-nums text-[#111111]/35">
                      {currentTrack.id} / {String(TRACKS.length).padStart(2, "0")}
                    </p>
                  </article>

                  {/* Tracklist shown on desktop only; mobile uses swipe left/right */}
                  <ul className="hidden lg:block space-y-0.5 text-[12px]">
                    {TRACKS.map((t, idx) => (
                      <li key={t.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setTrackIdx(idx);
                            elapsedRef.current = 0;
                            baseElapsedRef.current = 0;
                            startedAtRef.current = Date.now();
                            setElapsed(0);
                            setEmbedStart(0);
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
                </div>

                {/* Column 2: Paragraphs 1-3 + 19:6 photo after paragraph 1 */}
                <div className="order-2 lg:order-none flex flex-col gap-3 min-w-0">
                  {(() => {
                    const paragraphs = currentTrack.note ? currentTrack.note.split("\n\n") : [];
                    const first = paragraphs[0];
                    const mid = paragraphs.slice(1, 3);
                    return (
                      <>
                        {first && (
                          <p className="text-[12.5px] leading-[1.65] text-[#111111]/55 text-justify">
                            {first}
                          </p>
                        )}
                        {currentTrack.noteImages?.[0] && (
                          <div className="relative w-full mx-auto aspect-[19/6] bg-[#f4f4f4] overflow-hidden">
                            <Image
                              src={currentTrack.noteImages[0]}
                              alt={currentTrack.title}
                              fill
                              unoptimized
                              className="object-cover object-center"
                            />
                          </div>
                        )}
                        {mid.length > 0 && (
                          <p className="text-[12.5px] leading-[1.65] text-[#111111]/55 text-justify whitespace-pre-line">
                            {mid.join("\n\n")}
                          </p>
                        )}
                      </>
                    );
                  })()}
                </div>

                {/* Column 3: Paragraphs 4-5 + matching 19:6 photo underneath */}
                <aside className="order-3 lg:order-none flex flex-col gap-3 min-w-0">
                  {(() => {
                    const paragraphs = currentTrack.note ? currentTrack.note.split("\n\n") : [];
                    const tail = paragraphs.slice(3);
                    return (
                      <>
                        {tail.length > 0 && (
                          <p className="text-[12.5px] leading-[1.65] text-[#111111]/55 text-justify whitespace-pre-line">
                            {tail.join("\n\n")}
                          </p>
                        )}
                        {currentTrack.noteImages?.[1] && (
                          <div className="relative w-full mx-auto aspect-[19/6] bg-[#f4f4f4] overflow-hidden">
                            <Image
                              src={currentTrack.noteImages[1]}
                              alt={currentTrack.title}
                              fill
                              unoptimized
                              className="object-cover object-center"
                            />
                          </div>
                        )}
                      </>
                    );
                  })()}
                </aside>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Hidden YouTube audio player synced to play/pause & seek */}
      {playing && currentTrack.youtubeId && (
        <iframe
          ref={ytIframeRef}
          key={`${currentTrack.youtubeId}-${embedStart}`}
          src={`https://www.youtube.com/embed/${currentTrack.youtubeId}?autoplay=1&enablejsapi=1&start=${embedStart}&loop=1&playlist=${currentTrack.youtubeId}`}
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
