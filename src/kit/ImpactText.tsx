// ============================================================
// IMPACT TEXT — frase de impacto SOBRE el clip: 2-3 palabras
// gigantes en cursiva que entran palabra a palabra (golpe de escala
// + desenfoque). Modo "A ≠ B": "MÁS VENDIDA ≠ MEJOR COMPRA" pone la
// segunda línea después, con el ≠ dibujado. "|" también parte línea.
// *palabra* = color de acento.
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle } from "./VideoTheme";
import { clamp, splitAccent, NotEqual, KitSfx } from "./primitives";

export const ImpactText: React.FC<{ text: string; color?: string; scrim?: boolean }> = ({ text, color, scrim = true }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const neq = text.includes("≠");
  const rawLines = (neq ? text.split("≠") : text.split("|")).map((s) => s.trim()).filter(Boolean);
  const lines = rawLines.map((l) => splitAccent(l));
  const longest = Math.max(...rawLines.map((l) => l.replace(/\*/g, "").length));
  const size = Math.max(96, Math.min(190, Math.round(1650 / Math.max(6, longest * 0.62))));
  const out = interpolate(frame, [durationInFrames - 7, durationInFrames], [0, 1], clamp);
  // la segunda línea entra con una pausa (efecto "A → ≠ B")
  let k = 0;
  const LINE_GAP = 8;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {scrim && <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 75%, rgba(0,0,0,0) 100%)", opacity: interpolate(frame, [0, 6], [0, 1], clamp) * (1 - out) }} />}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - out, transform: `scale(${1 + out * 0.06})`, filter: out > 0.01 ? `blur(${out * 12}px)` : undefined }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.06 }}>
          {lines.map((words, li) => {
            const lineStart = li * LINE_GAP;
            return (
              <div key={li} style={{ display: "flex", alignItems: "center", gap: `0 ${size * 0.22}px`, ...headStyle(t, size), lineHeight: 1 }}>
                {neq && li > 0 && (() => {
                  const at = k * 4 + lineStart;
                  const p = spring({ frame: frame - at, fps, config: { damping: 12, stiffness: 260, mass: 0.6 } });
                  return (
                    <span style={{ display: "inline-block", opacity: interpolate(p, [0, 0.3], [0, 1], clamp), transform: `scale(${interpolate(p, [0, 1], [1.6, 1])})`, filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.6))" }}>
                      <NotEqual size={size} color={color ?? t.accent} />
                    </span>
                  );
                })()}
                {words.map((w, wi) => {
                  const at = (k++) * 4 + lineStart + (neq && li > 0 ? 4 : 0);
                  const p = spring({ frame: frame - at, fps, config: { damping: 13, stiffness: 240, mass: 0.6 } });
                  const c = w.acc || (neq && li > 0) ? color ?? t.accent : li > 0 && !neq ? color ?? t.accent : "#FFFFFF";
                  return (
                    <span
                      key={wi}
                      style={{
                        display: "inline-block",
                        color: c,
                        opacity: interpolate(p, [0, 0.3], [0, 1], clamp),
                        transform: `scale(${interpolate(p, [0, 1], [1.35, 1])}) translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
                        filter: p < 0.96 ? `blur(${interpolate(p, [0, 1], [12, 0])}px)` : undefined,
                        textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 14px 40px rgba(0,0,0,0.65)",
                        WebkitTextStroke: "2px rgba(0,0,0,0.35)",
                        paintOrder: "stroke fill",
                        paddingRight: "0.04em",
                      }}
                    >
                      {w.w}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <KitSfx src="swipe" at={0} volume={0.25} />
    </AbsoluteFill>
  );
};
