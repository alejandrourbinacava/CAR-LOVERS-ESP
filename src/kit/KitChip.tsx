// ============================================================
// KIT CHIP — chip estilo CarsZone sobre el clip: píldora oscura con
// borde de color e icono (✓ bueno, ⚠ ojo, ✗ malo; info = punto de
// acento). Abajo en el centro o arriba a la izquierda.
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme } from "./VideoTheme";
import { clamp, KitIcon } from "./primitives";
import type { Tone } from "./types";
import { kitHexA } from "./themeCore";

export const KitChip: React.FC<{ text: string; tone?: Tone; pos?: "bottom" | "topleft" }> = ({ text, tone = "info", pos = "bottom" }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const c = tone === "good" ? t.good : tone === "warn" ? t.warn : tone === "bad" ? t.bad : t.accent;
  const p = spring({ frame, fps, config: { damping: 15, stiffness: 210 } });
  const ic = spring({ frame: frame - 4, fps, config: { damping: 10, stiffness: 260 } });
  const out = interpolate(frame, [durationInFrames - 7, durationInFrames], [0, 1], clamp);
  const bottom = pos === "bottom";
  const icon = tone === "good" ? "check" : tone === "warn" ? "warn" : tone === "bad" ? "cross" : "dot";

  const chip = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: bottom ? "14px 34px 14px 18px" : "11px 28px 11px 14px",
        borderRadius: 999,
        background: "rgba(14,14,14,0.86)",
        border: `3px solid ${c}`,
        boxShadow: `0 12px 30px rgba(0,0,0,0.45), 0 0 18px ${kitHexA(c, 0.25)}`,
        fontFamily: t.fonts.ui,
        fontWeight: 800,
        fontSize: bottom ? 38 : 30,
        letterSpacing: "0.02em",
        textTransform: "uppercase",
        color: "#FFFFFF",
        whiteSpace: "nowrap",
        opacity: interpolate(p, [0, 0.3], [0, 1], clamp) * (1 - out),
        transform: `scale(${interpolate(p, [0, 1], [0.7, 1])}) translateY(${out * (bottom ? 30 : -30)}px)`,
        transformOrigin: bottom ? "center" : "left center",
      }}
    >
      <span style={{ display: "inline-flex", transform: `scale(${ic})` }}>
        <KitIcon kind={icon} size={bottom ? 42 : 34} color={c} fg={tone === "info" ? t.onAccent : "#111"} />
      </span>
      {text}
    </div>
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {bottom ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 90, display: "flex", justifyContent: "center" }}>{chip}</div>
      ) : (
        <div style={{ position: "absolute", left: 40, top: 96 }}>{chip}</div>
      )}
    </AbsoluteFill>
  );
};
