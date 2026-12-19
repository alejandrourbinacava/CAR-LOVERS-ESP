// ============================================================
// KIT LAYER — entrada/salida de los gráficos a pantalla completa
// según el set de transiciones del tema del vídeo:
//   whip   = barrido rápido con desenfoque de movimiento horizontal
//   punch  = golpe de escala 1,1 → 1 + destello corto
//   glitch = 3 fotogramas de bandas RGB y desplazamiento
//   push   = empuje vertical corto
// Sin disoluciones lentas (como Moto Lovers).
// ============================================================
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { useKitTheme } from "./VideoTheme";
import { MotionBlurX, KitSfx } from "./primitives";
import type { KitTransition } from "./types";

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const KitLayer: React.FC<{ index?: number; transition?: KitTransition; children: React.ReactNode; exit?: boolean }> = ({ index = 0, transition, children, exit = true }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { durationInFrames: D, width } = useVideoConfig();
  const tr: KitTransition = transition ?? t.transitions[index % t.transitions.length];
  const dir = index % 2 === 0 ? 1 : -1;

  let x = 0;
  let y = 0;
  let s = 1;
  let op = 1;
  let blur = 0;
  let flash = 0;
  let glitch = 0;

  // entrada
  if (tr === "whip") {
    x = interpolate(frame, [0, 6], [dir * width * 0.55, 0], { ...C, easing: Easing.out(Easing.cubic) });
    blur = interpolate(frame, [0, 6], [30, 0], { ...C, easing: Easing.out(Easing.quad) });
  } else if (tr === "punch") {
    s = interpolate(frame, [0, 4], [1.1, 1], { ...C, easing: Easing.out(Easing.cubic) });
    op = interpolate(frame, [0, 1], [0, 1], C);
    flash = interpolate(frame, [0, 3], [0.22, 0], C);
  } else if (tr === "glitch") {
    glitch = frame < 4 ? 1 - frame / 4 : 0;
    x = frame < 4 ? [26, -18, 10, -4][frame] : 0;
  } else {
    y = interpolate(frame, [0, 7], [56, 0], { ...C, easing: Easing.out(Easing.cubic) });
    op = interpolate(frame, [0, 4], [0, 1], C);
  }

  // salida (5 fotogramas)
  if (exit && frame >= D - 5) {
    const k = interpolate(frame, [D - 5, D], [0, 1], { ...C, easing: Easing.in(Easing.cubic) });
    if (tr === "whip") {
      x = -dir * width * 0.5 * k;
      blur = 26 * k;
    } else {
      op = 1 - k;
      s = 1 + 0.035 * k;
    }
  }

  return (
    <AbsoluteFill style={{ opacity: op }}>
      <KitSfx src={tr === "glitch" ? "glitch" : "whoosh"} at={0} volume={0.22} on={tr === "whip" || tr === "glitch"} />
      <MotionBlurX amount={blur} style={{ transform: `translate(${x}px, ${y}px) scale(${s})` }}>
        {children}
      </MotionBlurX>
      {glitch > 0 && (
        <AbsoluteFill style={{ mixBlendMode: "screen", opacity: glitch }}>
          {[0.12, 0.38, 0.61, 0.83].map((top, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${top * 100}%`,
                height: `${1.2 + i * 0.8}%`,
                background: i % 2 ? "rgba(0,230,255,0.38)" : "rgba(255,0,90,0.38)",
                transform: `translateX(${(i % 2 ? -1 : 1) * (30 + frame * 12)}px)`,
              }}
            />
          ))}
        </AbsoluteFill>
      )}
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
    </AbsoluteFill>
  );
};
