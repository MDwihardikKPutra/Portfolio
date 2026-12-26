"use client";

import { useCallback, useEffect, useState } from "react";
import type { SceneIndex } from "@/lib/portfolio-data";

const COS30 = Math.sqrt(3) / 2;
const SIN30 = 0.5;
const U = 19; // 1u key unit size
const OX = 178;
const OY = 46;

function iso(x: number, y: number, z: number): [number, number] {
  return [
    Number((OX + (x - y) * COS30 * U).toFixed(2)),
    Number((OY + (x + y) * SIN30 * U - z * U).toFixed(2)),
  ];
}

function pts(coords: [number, number, number][]): string {
  return coords.map(([x, y, z]) => iso(x, y, z).join(",")).join(" ");
}

interface KeyDef {
  id: string;
  label: string;
  char?: string;
  code: string;
  x: number;
  y: number;
  w: number;
  isMod?: boolean;
  isAccent?: boolean;
}

const RAW_ROWS: {
  y: number;
  keys: { label: string; char?: string; code: string; w: number; gap?: number; isMod?: boolean; isAccent?: boolean }[];
}[] = [
  {
    y: 0,
    keys: [
      { label: "ESC", code: "Escape", w: 1, isAccent: true },
      { label: "F1", code: "F1", w: 1, gap: 0.25 },
      { label: "F2", code: "F2", w: 1 },
      { label: "F3", code: "F3", w: 1 },
      { label: "F4", code: "F4", w: 1 },
      { label: "F5", code: "F5", w: 1, gap: 0.25 },
      { label: "F6", code: "F6", w: 1 },
      { label: "F7", code: "F7", w: 1 },
      { label: "F8", code: "F8", w: 1 },
      { label: "F9", code: "F9", w: 1, gap: 0.25 },
      { label: "F10", code: "F10", w: 1 },
      { label: "F11", code: "F11", w: 1 },
      { label: "F12", code: "F12", w: 1 },
      { label: "DEL", code: "Delete", w: 1, gap: 0.25, isMod: true },
    ],
  },
  {
    y: 1.15,
    keys: [
      { label: "~", char: "~", code: "Backquote", w: 1, isMod: true },
      { label: "1", char: "1", code: "Digit1", w: 1 },
      { label: "2", char: "2", code: "Digit2", w: 1 },
      { label: "3", char: "3", code: "Digit3", w: 1 },
      { label: "4", char: "4", code: "Digit4", w: 1 },
      { label: "5", char: "5", code: "Digit5", w: 1 },
      { label: "6", char: "6", code: "Digit6", w: 1 },
      { label: "7", char: "7", code: "Digit7", w: 1 },
      { label: "8", char: "8", code: "Digit8", w: 1 },
      { label: "9", char: "9", code: "Digit9", w: 1 },
      { label: "0", char: "0", code: "Digit0", w: 1 },
      { label: "-", char: "-", code: "Minus", w: 1 },
      { label: "=", char: "=", code: "Equal", w: 1 },
      { label: "BKSP", code: "Backspace", w: 2, isMod: true },
      { label: "PGU", code: "PageUp", w: 1, isMod: true },
    ],
  },
  {
    y: 2.15,
    keys: [
      { label: "TAB", code: "Tab", w: 1.5, isMod: true },
      { label: "Q", char: "q", code: "KeyQ", w: 1 },
      { label: "W", char: "w", code: "KeyW", w: 1 },
      { label: "E", char: "e", code: "KeyE", w: 1 },
      { label: "R", char: "r", code: "KeyR", w: 1 },
      { label: "T", char: "t", code: "KeyT", w: 1 },
      { label: "Y", char: "y", code: "KeyY", w: 1 },
      { label: "U", char: "u", code: "KeyU", w: 1 },
      { label: "I", char: "i", code: "KeyI", w: 1 },
      { label: "O", char: "o", code: "KeyO", w: 1 },
      { label: "P", char: "p", code: "KeyP", w: 1 },
      { label: "[", char: "[", code: "BracketLeft", w: 1 },
      { label: "]", char: "]", code: "BracketRight", w: 1 },
      { label: "\\", char: "\\", code: "Backslash", w: 1.5, isMod: true },
      { label: "PGD", code: "PageDown", w: 1, isMod: true },
    ],
  },
  {
    y: 3.15,
    keys: [
      { label: "CAPS", code: "CapsLock", w: 1.75, isMod: true },
      { label: "A", char: "a", code: "KeyA", w: 1 },
      { label: "S", char: "s", code: "KeyS", w: 1 },
      { label: "D", char: "d", code: "KeyD", w: 1 },
      { label: "F", char: "f", code: "KeyF", w: 1 },
      { label: "G", char: "g", code: "KeyG", w: 1 },
      { label: "H", char: "h", code: "KeyH", w: 1 },
      { label: "J", char: "j", code: "KeyJ", w: 1 },
      { label: "K", char: "k", code: "KeyK", w: 1 },
      { label: "L", char: "l", code: "KeyL", w: 1 },
      { label: ";", char: ";", code: "Semicolon", w: 1 },
      { label: "'", char: "'", code: "Quote", w: 1 },
      { label: "ENTER", code: "Enter", w: 2.25, isAccent: true },
      { label: "HM", code: "Home", w: 1, isMod: true },
    ],
  },
  {
    y: 4.15,
    keys: [
      { label: "SHIFT", code: "ShiftLeft", w: 2.25, isMod: true },
      { label: "Z", char: "z", code: "KeyZ", w: 1 },
      { label: "X", char: "x", code: "KeyX", w: 1 },
      { label: "C", char: "c", code: "KeyC", w: 1 },
      { label: "V", char: "v", code: "KeyV", w: 1 },
      { label: "B", char: "b", code: "KeyB", w: 1 },
      { label: "N", char: "n", code: "KeyN", w: 1 },
      { label: "M", char: "m", code: "KeyM", w: 1 },
      { label: ",", char: ",", code: "Comma", w: 1 },
      { label: ".", char: ".", code: "Period", w: 1 },
      { label: "/", char: "/", code: "Slash", w: 1 },
      { label: "SHFT", code: "ShiftRight", w: 1.75, isMod: true },
      { label: "↑", code: "ArrowUp", w: 1, isMod: true },
      { label: "END", code: "End", w: 1, isMod: true },
    ],
  },
  {
    y: 5.15,
    keys: [
      { label: "CTRL", code: "ControlLeft", w: 1.25, isMod: true },
      { label: "WIN", code: "MetaLeft", w: 1.25, isMod: true },
      { label: "ALT", code: "AltLeft", w: 1.25, isMod: true },
      { label: "SPACE", char: " ", code: "Space", w: 6.25 },
      { label: "ALT", code: "AltRight", w: 1, isMod: true },
      { label: "FN", code: "ContextMenu", w: 1, isMod: true },
      { label: "CTRL", code: "ControlRight", w: 1, isMod: true },
      { label: "←", code: "ArrowLeft", w: 1, isMod: true },
      { label: "↓", code: "ArrowDown", w: 1, isMod: true },
      { label: "→", code: "ArrowRight", w: 1, isMod: true },
    ],
  },
];

const KEYS: KeyDef[] = [];
const CHAR_BY_CODE = new Map<string, string>();
for (const row of RAW_ROWS) {
  let cursor = 0;
  row.keys.forEach((k, idx) => {
    cursor += k.gap ?? 0;
    KEYS.push({
      id: `${k.code}-${idx}`,
      label: k.label,
      char: k.char,
      code: k.code,
      x: cursor,
      y: row.y,
      w: k.w,
      isMod: k.isMod,
      isAccent: k.isAccent,
    });
    if (k.char) CHAR_BY_CODE.set(k.code, k.char);
    cursor += k.w;
  });
}

function kanagawaColors(k: KeyDef, isPressed: boolean) {
  if (isPressed) {
    return { top: "#0d1f2b", left: "#08141c", right: "#050d13", ink: "#f2ede0" };
  }
  if (k.isAccent) {
    return { top: "#b85c44", left: "#934632", right: "#733424", ink: "#f2ede0" };
  }
  if (k.isMod) {
    return { top: "#18384c", left: "#112838", right: "#0b1c27", ink: "#f2ede0" };
  }
  if (k.code === "Space") {
    return { top: "#ebe5d5", left: "#cdc5b2", right: "#b0a792", ink: "#0f2736" };
  }

  const cx = k.x + k.w * 0.5;
  const waveArc = 3.8 - Math.sin((cx / 15) * Math.PI * 0.9) * 2.15;
  const distToFoam = k.y - waveArc;

  if (Math.abs(distToFoam) < 0.72) {
    return { top: "#f2ede0", left: "#d7d0be", right: "#bab29f", ink: "#0f2736" };
  }
  if (distToFoam < -0.72) {
    return cx > 8
      ? { top: "#dce3e1", left: "#bac3c1", right: "#9aa4a2", ink: "#0f2736" }
      : { top: "#8fb3be", left: "#6e929e", right: "#527480", ink: "#0f2736" };
  }
  if (distToFoam < 1.55) {
    return { top: "#386f88", left: "#285368", right: "#1c3d4e", ink: "#f2ede0" };
  }
  return { top: "#1e4a63", left: "#15364a", right: "#0f2736", ink: "#f2ede0" };
}

interface MacroPadDef {
  id: string;
  num: string;
  label: string;
  col: number;
  row: number;
  scene?: SceneIndex;
  isTalk?: boolean;
}

const MACRO_PADS: MacroPadDef[] = [
  { id: "macro-01", num: "01", label: "HOME", col: 0, row: 0, scene: 0 },
  { id: "macro-02", num: "02", label: "PROJECTS", col: 1, row: 0, scene: 2 },
  { id: "macro-03", num: "03", label: "LOG", col: 0, row: 1, scene: 3 },
  { id: "macro-04", num: "04", label: "ARCHIVE", col: 1, row: 1, scene: 4 },
  { id: "macro-05", num: "05", label: "EMAIL", col: 0, row: 2, isTalk: true },
  { id: "macro-06", num: "06", label: "GITHUB", col: 1, row: 2, isTalk: true },
  { id: "macro-07", num: "07", label: "LINKEDIN", col: 0, row: 3, isTalk: true },
  { id: "macro-08", num: "08", label: "TALK", col: 1, row: 3, isTalk: true },
];

const CODE_BY_CHAR = new Map<string, string>();
CHAR_BY_CODE.forEach((ch, code) => {
  CODE_BY_CHAR.set(ch.toLowerCase(), code);
});
CODE_BY_CHAR.set(" ", "Space");
CODE_BY_CHAR.set("&", "Digit7");

const PROFILE_LINES: { text: string; sub: string }[] = [
  { text: "hi, i'm dyko", sub: "nice to meet u" },
  { text: "based in jkt", sub: "indonesia" },
  { text: "coffee & code", sub: "daily fuel" },
  { text: "cloud & web", sub: "what i enjoy" },
  { text: "make it work", sub: "then matter" },
  { text: "stay curious", sub: "keep learning" },
  { text: "let's build", sub: "something neat" },
  { text: "say hi anytime", sub: "open to chat" },
];

export function IsometricVisual({
  active = true,
  sectionLabel = "hello.",
  activeScene = 0,
  onSelectScene,
  talkOpen = false,
  onOpenTalk,
}: {
  active?: boolean;
  sectionLabel?: string;
  activeScene?: SceneIndex;
  onSelectScene?: (idx: SceneIndex) => void;
  talkOpen?: boolean;
  onOpenTalk?: () => void;
}) {
  const [pressedCode, setPressedCode] = useState<string | null>(null);
  const [pressedMacro, setPressedMacro] = useState<string | null>(null);
  const [typedText, setTypedText] = useState<string | null>(null);
  const [autoIdx, setAutoIdx] = useState(0);
  const [autoChar, setAutoChar] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [autoPressedCode, setAutoPressedCode] = useState<string | null>(null);

  // Continuous retro CRT typewriter + synchronized isometric keyboard presses
  useEffect(() => {
    if (typedText !== null) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const line = PROFILE_LINES[autoIdx % PROFILE_LINES.length].text;
    let delay = deleting ? 48 : 95;
    if (!deleting && autoChar === line.length) delay = 1400;
    else if (deleting && autoChar === 0) delay = 260;

    let releaseTimer = 0;
    const timer = window.setTimeout(() => {
      if (!deleting && autoChar < line.length) {
        const nextChar = line[autoChar].toLowerCase();
        const code = CODE_BY_CHAR.get(nextChar) ?? null;
        setAutoChar((c) => c + 1);
        if (code) {
          setAutoPressedCode(code);
          releaseTimer = window.setTimeout(() => setAutoPressedCode(null), 65);
        }
      } else if (!deleting && autoChar === line.length) {
        setAutoPressedCode("Enter");
        releaseTimer = window.setTimeout(() => setAutoPressedCode(null), 90);
        setDeleting(true);
      } else if (deleting && autoChar > 0) {
        setAutoChar((c) => c - 1);
        setAutoPressedCode("Backspace");
        releaseTimer = window.setTimeout(() => setAutoPressedCode(null), 40);
      } else {
        setAutoPressedCode(null);
        setDeleting(false);
        setAutoIdx((i) => (i + 1) % PROFILE_LINES.length);
      }
    }, delay);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(releaseTimer);
    };
  }, [autoIdx, autoChar, deleting, typedText]);

  const activeAutoLine = PROFILE_LINES[autoIdx % PROFILE_LINES.length];
  const screenText = typedText ?? activeAutoLine.text.slice(0, autoChar);
  const screenSub = typedText !== null ? "enter to resume" : activeAutoLine.sub;
  const anyKeyActive = pressedCode !== null || (typedText === null && autoPressedCode !== null);

  const cyclePersonalLine = () => {
    setTypedText(null);
    setDeleting(false);
    setAutoChar(0);
    setAutoIdx((i) => (i + 1) % PROFILE_LINES.length);
  };

  const applyKeyInput = useCallback((code: string, printable?: string) => {
    if (code === "Backspace") {
      setTypedText((t) => (t ?? sectionLabel).slice(0, -1));
      return;
    }
    if (code === "Escape" || code === "Delete") {
      setTypedText("");
      return;
    }
    if (code === "Enter") {
      setTypedText(null);
      return;
    }
    const ch = printable ?? CHAR_BY_CODE.get(code);
    if (ch) {
      setTypedText((t) => ((t ?? "") + ch).slice(-14));
    }
  }, [sectionLabel]);

  useEffect(() => {
    if (!active) return;
    const onDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      setPressedCode(e.code);
      const printable = e.key.length === 1 ? e.key : undefined;
      applyKeyInput(e.code, printable);
    };
    const onUp = () => setPressedCode(null);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [active, applyKeyInput]);

  // Classic retro CRT tube monitor coordinates (shifted slightly left so PC tower sits beside it)
  const mx0 = 1.6;
  const mx1 = 12.2;
  const my0 = -5.6;
  const my1 = -1.6;
  const mz0 = 1.25;
  const mz1 = 7.45;

  // Rear cathode-ray tube housing
  const rx0 = 3.1;
  const rx1 = 10.7;
  const ry0 = -7.1;
  const rz0 = 2.05;
  const rz1 = 6.25;

  // Retro vertical PC Tower right beside the CRT monitor
  const tx0 = 13.2;
  const tx1 = 16.2;
  const ty0 = -5.4;
  const ty1 = -1.5;
  const tz0 = 0;
  const tz1 = 5.9;

  const [headerTx, headerTy] = iso(mx0 + 0.95, my1, mz1 - 1.1);
  const [promptTx, promptTy] = iso(mx0 + 0.95, my1, mz0 + 2.65);
  const [subTx, subTy] = iso(mx0 + 0.95, my1, mz0 + 1.2);

  // Keyboard outer case coordinates
  const pad = 0.45;
  const cx0 = -pad;
  const cx1 = 16 + pad;
  const cy0 = -pad;
  const cy1 = 6.15 + pad;
  const caseBaseZ = 0;
  const caseTopZ = 0.68;

  // 2x4 Isometric Macropad / Shortcut Board right beside the 75% keyboard (flush depth y = -0.45..6.60)
  const macroX0 = 17.2;
  const macroX1 = 22.8;
  const macroY0 = -pad;
  const macroY1 = 6.15 + pad;
  const macroBaseZ = 0;
  const macroTopZ = 0.68;
  const macroPadW = 2.31;
  const macroPadD = 1.45;
  const macroGapX = 0.18;
  const macroGapY = 0.15;

  const triggerMacro = (padDef: MacroPadDef) => {
    if (padDef.isTalk) {
      onOpenTalk?.();
      return;
    }
    if (padDef.scene !== undefined) {
      onSelectScene?.(padDef.scene);
    }
  };

  return (
    <div
      className="w-full h-full flex items-center justify-center p-1 select-none"
      onMouseLeave={() => {
        setPressedCode(null);
        setPressedMacro(null);
      }}
    >
      <svg
        viewBox="46 -130 528 468"
        className="w-full max-w-[430px] max-h-[48dvh] h-auto overflow-visible"
        aria-label="Interactive 2D isometric desktop setup with PC tower, CRT monitor, 75 percent mechanical keyboard, and 8-key shortcut macropad"
      >
        <defs>
          <pattern id="crtScanlines" width="4" height="3.2" patternUnits="userSpaceOnUse">
            <rect width="4" height="1.3" fill="#040b10" fillOpacity="0.34" />
          </pattern>
        </defs>

        {/* ================= RETRO CRT TUBE MONITOR (BEHIND KEYBOARD) ================= */}
        {/* Ground shadow under CRT monitor */}
        <polygon
          fill="#0f2736"
          fillOpacity="0.14"
          points={pts([
            [mx0 + 0.3, my0 + 0.3, -0.02],
            [mx1 + 0.5, my0 + 0.3, -0.02],
            [mx1 + 0.5, my1 + 0.3, -0.02],
            [mx0 + 0.3, my1 + 0.3, -0.02],
          ])}
        />

        <g stroke="#0c1b24" strokeWidth="1.05" strokeLinejoin="round">
          {/* Stepped rear CRT tube hump */}
          <polygon
            fill="#1e3c4e"
            points={pts([
              [rx0, ry0, rz1],
              [rx1, ry0, rz1],
              [rx1, my0, rz1],
              [rx0, my0, rz1],
            ])}
          />
          <polygon
            fill="#0b1a23"
            points={pts([
              [rx1, ry0, rz1],
              [rx1, my0, rz1],
              [rx1, my0, rz0],
              [rx1, ry0, rz0],
            ])}
          />

          {/* Swivel CRT pedestal base */}
          <polygon
            fill="#152d3c"
            points={pts([
              [3.4, -1.75, 0.55],
              [10.4, -1.75, 0.55],
              [10.4, -1.75, 0],
              [3.4, -1.75, 0],
            ])}
          />
          <polygon
            fill="#0e202b"
            points={pts([
              [10.4, -4.8, 0.55],
              [10.4, -1.75, 0.55],
              [10.4, -1.75, 0],
              [10.4, -4.8, 0],
            ])}
          />
          <polygon
            fill="#1e3c4e"
            points={pts([
              [3.4, -4.8, 0.55],
              [10.4, -4.8, 0.55],
              [10.4, -1.75, 0.55],
              [3.4, -1.75, 0.55],
            ])}
          />

          {/* Deep boxy CRT monitor shell (cream-beige retro plastic OR Kanagawa slate — warm cream #e4dfd2 makes the CRT unmistakably vintage!) */}
          {/* Top face */}
          <polygon
            fill="#ede8dc"
            points={pts([
              [mx0, my0, mz1],
              [mx1, my0, mz1],
              [mx1, my1, mz1],
              [mx0, my1, mz1],
            ])}
          />
          {/* Right deep side face */}
          <polygon
            fill="#c3bdb0"
            points={pts([
              [mx1, my0, mz1],
              [mx1, my1, mz1],
              [mx1, my1, mz0],
              [mx1, my0, mz0],
            ])}
          />
          {/* Front thick CRT bezel */}
          <polygon
            fill="#dbd6c9"
            points={pts([
              [mx0, my1, mz1],
              [mx1, my1, mz1],
              [mx1, my1, mz0],
              [mx0, my1, mz0],
            ])}
          />
        </g>

        {/* Side CRT cooling vent slits on right cabinet side */}
        <g stroke="#0f2736" strokeOpacity="0.45" strokeWidth="0.9">
          {[-4.7, -4.3, -3.9, -3.5, -3.1, -2.7].map((vy) => {
            const [xA, yA] = iso(mx1, vy, mz0 + 0.9);
            const [xB, yB] = iso(mx1, vy, mz0 + 3.2);
            return <line key={vy} x1={xA} y1={yA} x2={xB} y2={yB} />;
          })}
        </g>

        {/* Recessed dark CRT bezel shadow & curved glass tube screen */}
        <g stroke="#0c1b24" strokeWidth="1" strokeLinejoin="round">
          <polygon
            fill="#152d3c"
            points={pts([
              [mx0 + 0.65, my1, mz1 - 0.6],
              [mx1 - 0.65, my1, mz1 - 0.6],
              [mx1 - 0.65, my1, mz0 + 0.85],
              [mx0 + 0.65, my1, mz0 + 0.85],
            ])}
          />
          {/* Glowing deep Prussian CRT glass (click to jump to next personal line) */}
          <polygon
            fill="#0d2230"
            onClick={cyclePersonalLine}
            className="cursor-pointer"
            points={pts([
              [mx0 + 0.85, my1, mz1 - 0.8],
              [mx1 - 0.85, my1, mz1 - 0.8],
              [mx1 - 0.85, my1, mz0 + 1.05],
              [mx0 + 0.85, my1, mz0 + 1.05],
            ])}
          />
          {/* Kanagawa horizon inside CRT glass */}
          <polygon
            fill="#1b435c"
            points={pts([
              [mx0 + 0.85, my1, mz0 + 2.25],
              [mx0 + 3.9, my1, mz0 + 2.95],
              [mx0 + 6.6, my1, mz0 + 2.25],
              [mx1 - 0.85, my1, mz0 + 1.9],
              [mx1 - 0.85, my1, mz0 + 1.05],
              [mx0 + 0.85, my1, mz0 + 1.05],
            ])}
          />
          {/* Scanlines overlay */}
          <polygon
            fill="url(#crtScanlines)"
            stroke="none"
            points={pts([
              [mx0 + 0.85, my1, mz1 - 0.8],
              [mx1 - 0.85, my1, mz1 - 0.8],
              [mx1 - 0.85, my1, mz0 + 1.05],
              [mx0 + 0.85, my1, mz0 + 1.05],
            ])}
          />
          {/* CRT power indicator LED (pulses brighter on every keypress) & mini floppy slot */}
          <polygon
            fill={anyKeyActive ? "#e87a5e" : "#b85c44"}
            points={pts([
              [mx1 - 1.35, my1, mz0 + 0.5],
              [mx1 - 0.95, my1, mz0 + 0.5],
              [mx1 - 0.95, my1, mz0 + 0.25],
              [mx1 - 1.35, my1, mz0 + 0.25],
            ])}
          />
          <polygon
            fill="#0f2736"
            points={pts([
              [mx0 + 1.1, my1, mz0 + 0.48],
              [mx0 + 5.2, my1, mz0 + 0.48],
              [mx0 + 5.2, my1, mz0 + 0.3],
              [mx0 + 1.1, my1, mz0 + 0.3],
            ])}
          />
        </g>

        {/* Live typed text projected onto the CRT tube */}
        <text
          x={0}
          y={0}
          fill="#8fb3be"
          fontSize="9.5"
          fontWeight="400"
          transform={`translate(${headerTx}, ${headerTy}) matrix(${COS30.toFixed(4)}, ${SIN30}, 0, 1, 0, 0)`}
          className="pointer-events-none select-none"
        >
          dykoputra.space
        </text>
        <text
          x={0}
          y={0}
          fill="#f2ede0"
          fontSize="16"
          fontWeight="400"
          transform={`translate(${promptTx}, ${promptTy}) matrix(${COS30.toFixed(4)}, ${SIN30}, 0, 1, 0, 0)`}
          className="pointer-events-none select-none"
        >
          &gt; {screenText}_
        </text>
        <text
          x={0}
          y={0}
          fill="#f2ede0"
          fillOpacity="0.65"
          fontSize="8"
          fontWeight="400"
          transform={`translate(${subTx}, ${subTy}) matrix(${COS30.toFixed(4)}, ${SIN30}, 0, 1, 0, 0)`}
          className="pointer-events-none select-none"
        >
          {screenSub}
        </text>

        {/* ================= RETRO DESKTOP PC TOWER (BESIDE CRT) ================= */}
        <polygon
          fill="#0f2736"
          fillOpacity="0.14"
          points={pts([
            [tx0 + 0.25, ty0 + 0.25, -0.02],
            [tx1 + 0.45, ty0 + 0.25, -0.02],
            [tx1 + 0.45, ty1 + 0.35, -0.02],
            [tx0 + 0.25, ty1 + 0.35, -0.02],
          ])}
        />
        <g stroke="#0c1b24" strokeWidth="1.05" strokeLinejoin="round">
          {/* Top face */}
          <polygon
            fill="#1e3c4e"
            points={pts([
              [tx0, ty0, tz1],
              [tx1, ty0, tz1],
              [tx1, ty1, tz1],
              [tx0, ty1, tz1],
            ])}
          />
          {/* Right side face */}
          <polygon
            fill="#0e202b"
            points={pts([
              [tx1, ty0, tz1],
              [tx1, ty1, tz1],
              [tx1, ty1, tz0],
              [tx1, ty0, tz0],
            ])}
          />
          {/* Front tower bezel */}
          <polygon
            fill="#dbd6c9"
            points={pts([
              [tx0, ty1, tz1],
              [tx1, ty1, tz1],
              [tx1, ty1, tz0],
              [tx0, ty1, tz0],
            ])}
          />
          {/* Optical drive bay */}
          <polygon
            fill="#152d3c"
            points={pts([
              [tx0 + 0.35, ty1, tz1 - 0.55],
              [tx1 - 0.35, ty1, tz1 - 0.55],
              [tx1 - 0.35, ty1, tz1 - 1.15],
              [tx0 + 0.35, ty1, tz1 - 1.15],
            ])}
          />
          {/* Floppy bay + slot */}
          <polygon
            fill="#152d3c"
            points={pts([
              [tx0 + 0.35, ty1, tz1 - 1.45],
              [tx1 - 0.35, ty1, tz1 - 1.45],
              [tx1 - 0.35, ty1, tz1 - 1.95],
              [tx0 + 0.35, ty1, tz1 - 1.95],
            ])}
          />
          {/* Terracotta power switch */}
          <polygon
            fill="#b85c44"
            points={pts([
              [tx0 + 0.55, ty1, tz1 - 2.45],
              [tx0 + 1.15, ty1, tz1 - 2.45],
              [tx0 + 1.15, ty1, tz1 - 2.9],
              [tx0 + 0.55, ty1, tz1 - 2.9],
            ])}
          />
          {/* Front lower intake grill */}
          <polygon
            fill="#152d3c"
            fillOpacity="0.85"
            points={pts([
              [tx0 + 0.4, ty1, tz0 + 1.45],
              [tx1 - 0.4, ty1, tz0 + 1.45],
              [tx1 - 0.4, ty1, tz0 + 0.35],
              [tx0 + 0.4, ty1, tz0 + 0.35],
            ])}
          />
        </g>
        {/* Tower right-side ventilation slits */}
        <g stroke="#f2ede0" strokeOpacity="0.22" strokeWidth="0.85">
          {[-4.5, -4.1, -3.7, -3.3, -2.9].map((vy) => {
            const [xA, yA] = iso(tx1, vy, tz0 + 0.7);
            const [xB, yB] = iso(tx1, vy, tz0 + 2.6);
            return <line key={vy} x1={xA} y1={yA} x2={xB} y2={yB} />;
          })}
        </g>

        {/* ================= 75% MECHANICAL KEYBOARD ================= */}
        <polygon
          fill="#0f2736"
          fillOpacity="0.14"
          points={pts([
            [cx0 + 0.25, cy0 + 0.25, -0.02],
            [cx1 + 0.4, cy0 + 0.25, -0.02],
            [cx1 + 0.4, cy1 + 0.4, -0.02],
            [cx0 + 0.25, cy1 + 0.4, -0.02],
          ])}
        />

        <g stroke="#0c1b24" strokeWidth="1.05" strokeLinejoin="round">
          <polygon
            fill="#152d3c"
            points={pts([
              [cx0, cy1, caseTopZ],
              [cx1, cy1, caseTopZ],
              [cx1, cy1, caseBaseZ],
              [cx0, cy1, caseBaseZ],
            ])}
          />
          <polygon
            fill="#0e202b"
            points={pts([
              [cx1, cy0, caseTopZ],
              [cx1, cy1, caseTopZ],
              [cx1, cy1, caseBaseZ],
              [cx1, cy0, caseBaseZ],
            ])}
          />
          <polygon
            fill="#1e3c4e"
            points={pts([
              [cx0, cy0, caseTopZ],
              [cx1, cy0, caseTopZ],
              [cx1, cy1, caseTopZ],
              [cx0, cy1, caseTopZ],
            ])}
          />
          <polygon
            fill="#09151c"
            points={pts([
              [-0.08, -0.08, caseTopZ],
              [16.08, -0.08, caseTopZ],
              [16.08, 6.23, caseTopZ],
              [-0.08, 6.23, caseTopZ],
            ])}
          />
        </g>

        {KEYS.map((k) => {
          const isPressed = pressedCode === k.code || (typedText === null && autoPressedCode === k.code);
          const x0 = k.x + 0.07;
          const x1 = k.x + k.w - 0.07;
          const y0 = k.y + 0.07;
          const y1 = k.y + 0.93;
          const z0 = caseTopZ;
          const z1 = isPressed ? caseTopZ + 0.22 : caseTopZ + 0.52;
          const inset = 0.09;
          const c = kanagawaColors(k, isPressed);
          const [tx, ty] = iso((x0 + x1) * 0.5, (y0 + y1) * 0.5, z1);
          const fontSize = k.label.length >= 4 ? 4.3 : k.label.length >= 2 ? 5.1 : 6.4;

          return (
            <g
              key={k.id}
              onMouseEnter={() => setPressedCode(k.code)}
              onMouseDown={() => {
                setPressedCode(k.code);
                applyKeyInput(k.code, k.char);
              }}
              onMouseUp={() => setPressedCode(null)}
              className="cursor-pointer"
            >
              <g stroke="#0c1b24" strokeWidth="0.82" strokeLinejoin="round">
                <polygon
                  fill={c.left}
                  points={pts([
                    [x0 + inset, y1 - inset, z1],
                    [x1 - inset, y1 - inset, z1],
                    [x1, y1, z0],
                    [x0, y1, z0],
                  ])}
                />
                <polygon
                  fill={c.right}
                  points={pts([
                    [x1 - inset, y0 + inset, z1],
                    [x1 - inset, y1 - inset, z1],
                    [x1, y1, z0],
                    [x1, y0, z0],
                  ])}
                />
                <polygon
                  fill={c.top}
                  points={pts([
                    [x0 + inset, y0 + inset, z1],
                    [x1 - inset, y0 + inset, z1],
                    [x1 - inset, y1 - inset, z1],
                    [x0 + inset, y1 - inset, z1],
                  ])}
                />
              </g>
              <text
                x={0}
                y={0}
                fill={c.ink}
                fillOpacity={0.92}
                fontSize={fontSize}
                fontWeight="400"
                textAnchor="middle"
                dominantBaseline="central"
                transform={`translate(${tx}, ${ty}) matrix(${COS30.toFixed(4)}, ${SIN30}, ${(-COS30).toFixed(4)}, ${SIN30}, 0, 0)`}
                className="pointer-events-none select-none"
              >
                {k.label}
              </text>
            </g>
          );
        })}

        {/* ================= 2x4 ISOMETRIC MACROPAD / SHORTCUT BOARD (RIGHT OF KEYBOARD) ================= */}
        {/* Short desk cable linking right edge of keyboard to macropad */}
        <polyline
          fill="none"
          stroke="#0f2736"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={[
            iso(cx1, 0.75, 0.24).join(","),
            iso(cx1 + 0.38, 0.75, 0.12).join(","),
            iso(macroX0, 0.75, 0.24).join(","),
          ].join(" ")}
        />

        {/* Macropad desk shadow */}
        <polygon
          fill="#0f2736"
          fillOpacity="0.14"
          points={pts([
            [macroX0 + 0.25, macroY0 + 0.25, -0.02],
            [macroX1 + 0.4, macroY0 + 0.25, -0.02],
            [macroX1 + 0.4, macroY1 + 0.4, -0.02],
            [macroX0 + 0.25, macroY1 + 0.4, -0.02],
          ])}
        />

        {/* Macropad Prussian Indigo bevel case */}
        <g stroke="#0c1b24" strokeWidth="1.05" strokeLinejoin="round">
          <polygon
            fill="#152d3c"
            points={pts([
              [macroX0, macroY1, macroTopZ],
              [macroX1, macroY1, macroTopZ],
              [macroX1, macroY1, macroBaseZ],
              [macroX0, macroY1, macroBaseZ],
            ])}
          />
          <polygon
            fill="#0e202b"
            points={pts([
              [macroX1, macroY0, macroTopZ],
              [macroX1, macroY1, macroTopZ],
              [macroX1, macroY1, macroBaseZ],
              [macroX1, macroY0, macroBaseZ],
            ])}
          />
          <polygon
            fill="#1e3c4e"
            points={pts([
              [macroX0, macroY0, macroTopZ],
              [macroX1, macroY0, macroTopZ],
              [macroX1, macroY1, macroTopZ],
              [macroX0, macroY1, macroTopZ],
            ])}
          />
          <polygon
            fill="#09151c"
            points={pts([
              [17.5, -0.15, macroTopZ],
              [22.5, -0.15, macroTopZ],
              [22.5, 6.3, macroTopZ],
              [17.5, 6.3, macroTopZ],
            ])}
          />
        </g>

        {/* 8 Isometric tactile shortcut keycaps */}
        {MACRO_PADS.map((padDef) => {
          const isPressed = pressedMacro === padDef.id;
          const isSelected = padDef.isTalk
            ? talkOpen && padDef.id === "macro-08"
            : activeScene === padDef.scene;
          const depressed = isPressed || isSelected;

          const x0 = 17.6 + padDef.col * (macroPadW + macroGapX);
          const x1 = x0 + macroPadW;
          const y0 = -0.05 + padDef.row * (macroPadD + macroGapY);
          const y1 = y0 + macroPadD;
          const z0 = macroTopZ;
          const z1 = depressed ? macroTopZ + 0.24 : macroTopZ + 0.56;
          const inset = 0.11;

          const colors = padDef.isTalk
            ? isSelected
              ? { top: "#a84b34", left: "#863a27", right: "#692c1c", ink: "#f2ede0" }
              : { top: "#386f88", left: "#285368", right: "#1c3d4e", ink: "#f2ede0" }
            : isSelected
              ? { top: "#a84b34", left: "#863a27", right: "#692c1c", ink: "#f2ede0" }
              : isPressed
                ? { top: "#d5cec0", left: "#b8b0a0", right: "#9c9382", ink: "#0f2736" }
                : { top: "#f2ede0", left: "#d7d0be", right: "#bab29f", ink: "#0f2736" };

          const [numTx, numTy] = iso(x0 + 0.38, y0 + 0.36, z1);
          const [labelTx, labelTy] = iso((x0 + x1) * 0.5, (y0 + y1) * 0.58, z1);
          const isoMatrix = `matrix(${COS30.toFixed(4)}, ${SIN30}, ${(-COS30).toFixed(4)}, ${SIN30}, 0, 0)`;

          return (
            <g
              key={padDef.id}
              role="button"
              tabIndex={0}
              aria-label={`Shortcut ${padDef.num}: ${padDef.label}`}
              aria-pressed={isSelected}
              onMouseEnter={() => setPressedMacro(padDef.id)}
              onMouseLeave={() => setPressedMacro(null)}
              onMouseDown={() => {
                setPressedMacro(padDef.id);
                triggerMacro(padDef);
              }}
              onMouseUp={() => setPressedMacro(null)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerMacro(padDef);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <g stroke="#0c1b24" strokeWidth="0.9" strokeLinejoin="round">
                <polygon
                  fill={colors.left}
                  points={pts([
                    [x0 + inset, y1 - inset, z1],
                    [x1 - inset, y1 - inset, z1],
                    [x1, y1, z0],
                    [x0, y1, z0],
                  ])}
                />
                <polygon
                  fill={colors.right}
                  points={pts([
                    [x1 - inset, y0 + inset, z1],
                    [x1 - inset, y1 - inset, z1],
                    [x1, y1, z0],
                    [x1, y0, z0],
                  ])}
                />
                <polygon
                  fill={colors.top}
                  points={pts([
                    [x0 + inset, y0 + inset, z1],
                    [x1 - inset, y0 + inset, z1],
                    [x1 - inset, y1 - inset, z1],
                    [x0 + inset, y1 - inset, z1],
                  ])}
                />
              </g>

              {/* Corner LED indicator */}
              <polygon
                fill={isSelected ? "#f2ede0" : padDef.isTalk ? "#b85c44" : "#0f2736"}
                fillOpacity={isSelected || padDef.isTalk ? 1 : 0.24}
                stroke="none"
                points={pts([
                  [x1 - 0.52, y0 + 0.24, z1],
                  [x1 - 0.24, y0 + 0.24, z1],
                  [x1 - 0.24, y0 + 0.4, z1],
                  [x1 - 0.52, y0 + 0.4, z1],
                ])}
              />

              {/* Shortcut number (01..08) */}
              <text
                x={0}
                y={0}
                fill={colors.ink}
                fillOpacity={isSelected ? 0.85 : 0.58}
                fontSize="4.1"
                fontWeight="400"
                textAnchor="middle"
                dominantBaseline="central"
                transform={`translate(${numTx}, ${numTy}) ${isoMatrix}`}
                className="pointer-events-none select-none"
              >
                {padDef.num}
              </text>

              {/* Keycap legend */}
              <text
                x={0}
                y={0}
                fill={colors.ink}
                fillOpacity={0.98}
                fontSize={padDef.label.length >= 7 ? 5.2 : 6.1}
                fontWeight="500"
                textAnchor="middle"
                dominantBaseline="central"
                transform={`translate(${labelTx}, ${labelTy}) ${isoMatrix}`}
                className="pointer-events-none select-none"
              >
                {padDef.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
