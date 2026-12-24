// ============================================================
// CUT FX — efecto de corte de 8 fotogramas sobre el b-roll
// (sin sonido). Rota entre 4 variantes: destello, estela
// horizontal, ráfaga radial y glitch RGB.
// ============================================================
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig, Easing } from "remotion";
import { accentA } from "../theme";
import { MotionBlurX } from "../kit/primitives";

export const CutFX: React.FC<{ variant: number }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [0, 8], [1, 0], { extrapolateRight: "clamp" });
  const v = variant % 4;
  if (v === 0) return <AbsoluteFill style={{ background: "#fff", opacity: 0.55 * k * k }} />;
  if (v === 1)
    return (
      <AbsoluteFill
        style={{
          background:
            `linear-gradient(90deg, rgba(255,255,255,0) 0%, ${accentA(0.55)} 45%, rgba(255,255,255,0.7) 50%, ${accentA(0.55)} 55%, rgba(255,255,255,0) 100%)`,
          transform: `translateX(${(1 - k) * 100 - 50}%)`,
          opacity: k,
        }}
      />
    );
  if (v === 2)
    return (
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 20%, rgba(255,255,255,0.65) 100%)",
          opacity: k,
          transform: `scale(${1 + (1 - k) * 0.25})`,
        }}
      />
    );
  const sh = (frame % 3) * 14 - 14;
  return (
    <AbsoluteFill style={{ opacity: k * 0.85, mixBlendMode: "screen" }}>
      <AbsoluteFill style={{ background: "rgba(255,0,60,0.35)", transform: `translateX(${sh}px)` }} />
      <AbsoluteFill style={{ background: "rgba(0,220,255,0.30)", transform: `translateX(${-sh}px)` }} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------
// MOTION KIT (opt-in): envoltorios para el clip, no cambian CutFX.
// ------------------------------------------------------------

// Barrido rápido (whip-pan): el contenido entra desplazado `distance` px con desenfoque
// de movimiento horizontal que se resuelve en `frames` fotogramas (y/o sale igual).
export const WhipPan: React.FC<{ children: React.ReactNode; frames?: number; distance?: number; dir?: 1 | -1; mode?: "in" | "out" | "both"; blur?: number }> = ({
  children,
  frames = 4,
  distance = 120,
  dir = 1,
  mode = "in",
  blur = 26,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) } as const;
  let x = 0;
  let b = 0;
  if (mode !== "out" && frame < frames) {
    x = interpolate(frame, [0, frames], [dir * distance, 0], o);
    b = interpolate(frame, [0, frames], [blur, 0], o);
  }
  const o0 = durationInFrames - frames;
  if (mode !== "in" && frame >= o0) {
    x = interpolate(frame, [o0, durationInFrames], [0, -dir * distance], { ...o, easing: Easing.in(Easing.cubic) });
    b = interpolate(frame, [o0, durationInFrames], [0, blur], { ...o, easing: Easing.in(Easing.cubic) });
  }
  return (
    <MotionBlurX amount={b} style={{ transform: `translateX(${x}px)` }}>
      {children}
    </MotionBlurX>
  );
};

// Zoom de golpe (punch-zoom): escala 1 → `to` en `frames` fotogramas a partir de `at`;
// con hold=false vuelve a 1 en 10 fotogramas.
export const PunchZoom: React.FC<{ children: React.ReactNode; at?: number; frames?: number; to?: number; hold?: boolean }> = ({ children, at = 0, frames = 3, to = 1.08, hold = true }) => {
  const frame = useCurrentFrame();
  const up = interpolate(frame, [at, at + frames], [1, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const back = hold ? 0 : interpolate(frame, [at + frames + 4, at + frames + 14], [0, to - 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${up - back})` }}>{children}</AbsoluteFill>;
};
