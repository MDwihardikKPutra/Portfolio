"use client";

import { useState } from "react";
import type { SceneIndex } from "@/lib/portfolio-data";

const COS30 = Math.sqrt(3) / 2;
const SIN30 = 0.5;
const S = 14;
const OX = 66;
const OY = 56;

function iso(x: number, y: number, z: number): [number, number] {
  return [
    Number((OX + (x - y) * COS30 * S).toFixed(2)),
    Number((OY + (x + y) * SIN30 * S - z * S).toFixed(2)),
  ];
}

function pts(coords: [number, number, number][]): string {
  return coords.map(([x, y, z]) => iso(x, y, z).join(",")).join(" ");
}

interface BoxProps {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  top: string;
  left: string;
  right: string;
  stroke: string;
}

function Box({ x0, x1, y0, y1, z0, z1, top, left, right, stroke }: BoxProps) {
  return (
    <g stroke={stroke} strokeWidth="0.95" strokeLinejoin="round">
      <polygon
        fill={left}
        points={pts([
          [x0, y1, z1],
          [x1, y1, z1],
          [x1, y1, z0],
          [x0, y1, z0],
        ])}
      />
      <polygon
        fill={right}
        points={pts([
          [x1, y0, z1],
          [x1, y1, z1],
          [x1, y1, z0],
          [x1, y0, z0],
        ])}
      />
      <polygon
        fill={top}
        points={pts([
          [x0, y0, z1],
          [x1, y0, z1],
          [x1, y1, z1],
          [x0, y1, z1],
        ])}
      />
    </g>
  );
}

const PAL = {
  washi: { top: "#f2ede0", left: "#d7d0be", right: "#bab29f" },
  slate: { top: "#386f88", left: "#285368", right: "#1c3d4e" },
  deep: { top: "#1e4a63", left: "#15364a", right: "#0d2230" },
  seal: { top: "#b85c44", left: "#934632", right: "#733424" },
  mist: { top: "#8fb3be", left: "#6e929e", right: "#527480" },
};

export function IsometricSceneEmblem({
  scene,
  dark,
  compact = false,
  mini = false,
}: {
  scene: SceneIndex;
  dark: boolean;
  compact?: boolean;
  mini?: boolean;
}) {
  const [activePart, setActivePart] = useState<number>(0);
  const [shutterFlash, setShutterFlash] = useState(false);
  const stroke = dark ? "#09151c" : "#0f2736";

  const triggerShutter = () => {
    setShutterFlash(true);
    setActivePart((p) => (p + 1) % 3);
    window.setTimeout(() => setShutterFlash(false), 220);
  };

  const sizeClass = mini
    ? "w-[32px] h-[22px]"
    : compact
      ? "w-[68px] h-[46px]"
      : "w-[140px] h-[94px]";

  return (
    <svg
      viewBox="0 0 132 88"
      className={`${sizeClass} overflow-visible select-none`}
      aria-hidden="true"
    >
      {/* Scene 0 (Home): Mini CRT Tube Monitor */}
      {scene === 0 && (
        <g>
          <Box x0={-1.5} x1={1.5} y0={-1.6} y1={0.9} z0={0} z1={2.1} {...PAL.washi} stroke={stroke} />
          <Box x0={-1.1} x1={1.1} y0={0.9} y1={1.05} z0={0.4} z1={1.75} {...PAL.deep} stroke={stroke} />
          <Box x0={0.7} x1={1.2} y0={0.9} y1={1.06} z0={0.1} z1={0.3} {...PAL.seal} stroke={stroke} />
        </g>
      )}

      {/* Scene 1 (About): Interactive 3-layer monograph stack */}
      {scene === 1 &&
        [
          { z0: 0, z1: 0.55, x0: -1.8, x1: 1.6, y0: -1.4, y1: 1.4, c: PAL.slate },
          { z0: 0.55, z1: 1.1, x0: -1.5, x1: 1.5, y0: -1.1, y1: 1.3, c: PAL.washi },
          { z0: 1.1, z1: 1.6, x0: -1.1, x1: 1.2, y0: -0.9, y1: 1.1, c: PAL.seal },
        ].map((b, i) => {
          const pulled = activePart === i;
          return (
            <g
              key={i}
              onMouseEnter={() => setActivePart(i)}
              onClick={() => setActivePart(i)}
              style={{
                transform: pulled ? "translate(6px, -3px)" : "translate(0px, 0px)",
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="cursor-pointer"
            >
              <Box {...b} {...b.c} stroke={stroke} />
            </g>
          );
        })}

      {/* Scene 2 (Projects): Interactive 3 cascading browser windows */}
      {scene === 2 &&
        [
          { x0: -1.6, x1: 1.2, y0: -1.6, y1: 0.8, z0: 0, z1: 1.1, c: PAL.deep },
          { x0: -0.8, x1: 1.8, y0: -0.8, y1: 1.5, z0: 0.35, z1: 1.45, c: PAL.mist },
          { x0: 0.0, x1: 2.1, y0: 0.1, y1: 1.9, z0: 0.7, z1: 1.75, c: PAL.washi },
        ].map((w, i) => {
          const lifted = activePart === i;
          return (
            <g
              key={i}
              onMouseEnter={() => setActivePart(i)}
              onClick={() => setActivePart(i)}
              style={{
                transform: lifted ? "translateY(-7px)" : "translateY(0px)",
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="cursor-pointer"
            >
              <Box {...w} {...(lifted ? PAL.seal : w.c)} stroke={stroke} />
            </g>
          );
        })}

      {/* Scene 3 (Log): Interactive slide-out server rack blades */}
      {scene === 3 &&
        [0, 0.72, 1.44].map((z0, i) => {
          const slid = activePart === i;
          const colors = [PAL.deep, PAL.slate, PAL.washi][i];
          return (
            <g
              key={i}
              onMouseEnter={() => setActivePart(i)}
              onClick={() => setActivePart(i)}
              style={{
                transform: slid ? "translate(8px, 4px)" : "translate(0px, 0px)",
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="cursor-pointer"
            >
              <Box x0={-1.5} x1={1.5} y0={-1.3} y1={1.3} z0={z0} z1={z0 + 0.55} {...colors} stroke={stroke} />
              <Box
                x0={0.8}
                x1={1.3}
                y0={0.5}
                y1={1.0}
                z0={z0 + 0.55}
                z1={z0 + 0.72}
                {...(slid ? PAL.seal : PAL.mist)}
                stroke={stroke}
              />
            </g>
          );
        })}

      {/* Scene 4 (Archive): Interactive isometric camera */}
      {scene === 4 && (
        <g onClick={triggerShutter} className="cursor-pointer">
          <Box x0={-1.6} x1={1.6} y0={-1.0} y1={1.1} z0={0} z1={1.5} {...PAL.slate} stroke={stroke} />
          <g
            style={{
              transform: shutterFlash ? "translate(-3px, 2px)" : "translate(0px, 0px)",
              transition: "transform 160ms ease",
            }}
          >
            <Box
              x0={-0.6}
              x1={0.7}
              y0={1.1}
              y1={1.85}
              z0={0.3}
              z1={1.2}
              {...(shutterFlash ? PAL.seal : PAL.washi)}
              stroke={stroke}
            />
          </g>
          <g
            style={{
              transform: shutterFlash ? "translateY(3px)" : "translateY(0px)",
              transition: "transform 140ms ease",
            }}
          >
            <Box x0={0.7} x1={1.3} y0={-0.5} y1={0.1} z0={1.5} z1={1.9} {...PAL.seal} stroke={stroke} />
          </g>
        </g>
      )}

      {/* Scene 5 (Process): Interactive ascending 3-step staircase */}
      {scene === 5 &&
        [
          { x0: -1.8, x1: -0.6, z1: 0.65, base: PAL.mist },
          { x0: -0.6, x1: 0.6, z1: 1.3, base: PAL.slate },
          { x0: 0.6, x1: 1.8, z1: 1.95, base: PAL.deep },
        ].map((step, i) => {
          const active = activePart === i;
          return (
            <g
              key={i}
              onMouseEnter={() => setActivePart(i)}
              onClick={() => setActivePart(i)}
              style={{
                transform: active ? "translateY(-5px)" : "translateY(0px)",
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="cursor-pointer"
            >
              <Box
                x0={step.x0}
                x1={step.x1}
                y0={-1.1}
                y1={1.1}
                z0={0}
                z1={step.z1}
                {...(active ? PAL.seal : step.base)}
                stroke={stroke}
              />
            </g>
          );
        })}

      {/* Scene 6 (Contact): Interactive isometric envelope */}
      {scene === 6 && (
        <g
          onMouseEnter={() => setActivePart(1)}
          onMouseLeave={() => setActivePart(0)}
          onClick={() => setActivePart((p) => (p === 1 ? 0 : 1))}
          className="cursor-pointer"
        >
          <Box x0={-1.7} x1={1.7} y0={-1.2} y1={1.2} z0={0} z1={0.75} {...PAL.deep} stroke={stroke} />
          <g
            style={{
              transform: activePart === 1 ? "translateY(-8px)" : "translateY(0px)",
              transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <Box x0={-1.45} x1={1.45} y0={-0.95} y1={0.95} z0={0.75} z1={1.08} {...PAL.washi} stroke={stroke} />
            <Box x0={-0.38} x1={0.38} y0={-0.38} y1={0.38} z0={1.08} z1={1.32} {...PAL.seal} stroke={stroke} />
          </g>
        </g>
      )}
    </svg>
  );
}
