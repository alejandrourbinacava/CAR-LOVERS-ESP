// ============================================================
// VERDICT STAMP — sello de veredicto: "VEREDICTO" espaciado y caja
// inclinada −4° con borde grueso. COMPRAR (verde) / ESPERAR
// (amarillo) / EVITAR (rojo). Entra de golpe: escala 1,3 → 1 con
// rebote en ~6 fotogramas. Textos sobreescribibles (doblajes).
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { PlainBG, KitSfx, ease, clamp } from "./primitives";
import { kitHexA, normVerdict } from "./themeCore";
import type { Verdict } from "./types";

export const VERDICT_LABELS_ES = { buy: "COMPRAR", wait: "ESPERAR", avoid: "EVITAR" } as const;

export const VerdictStamp: React.FC<{ verdict: Verdict; text?: string; sub?: string; label?: string; full?: boolean }> = ({
  verdict,
  text,
  sub,
  label = "VEREDICTO",
  full = true,
}) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = normVerdict(verdict);
  const color = v === "buy" ? t.good : v === "wait" ? t.warn : t.bad;
  const word = text ?? VERDICT_LABELS_ES[v];
  const AT = 4;
  const p = spring({ frame: frame - AT, fps, config: { damping: 9, stiffness: 320, mass: 0.55 } });
  const scale = interpolate(p, [0, 1], [1.3, 1]);
  const op = interpolate(frame - AT, [0, 2], [0, 1], clamp);
  const shake = frame >= AT + 2 && frame < AT + 7 ? ((frame % 2) * 2 - 1) * (AT + 7 - frame) * 1.6 : 0;
  const size = word.length > 9 ? 150 : 190;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {full ? <PlainBG /> : <AbsoluteFill style={{ background: "radial-gradient(70% 70% at 50% 50%, rgba(0,0,0,0.72), rgba(0,0,0,0.35))" }} />}
      <KitSfx src="impact" at={AT + 1} volume={0.65} />
      {/* halo del color del veredicto */}
      <AbsoluteFill style={{ background: `radial-gradient(42% 38% at 50% 52%, ${kitHexA(color, 0.16 * op)}, rgba(0,0,0,0) 75%)` }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `translate(${shake}px, ${-shake * 0.6}px)` }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
          <div style={{ ...labelStyle(t, 30, "#E6E6E6"), paddingLeft: "0.42em", opacity: ease(frame, 0, 8, 0, 1), transform: `translateY(${ease(frame, 0, 8, -16, 0)}px)` }}>{label}</div>
          <div
            style={{
              transform: `rotate(-4deg) scale(${scale})`,
              opacity: op,
              border: `12px solid ${color}`,
              borderRadius: 14,
              padding: "18px 70px 10px",
              background: kitHexA(color, 0.08),
              boxShadow: `0 0 0 3px ${kitHexA(color, 0.25)} inset, 0 30px 70px rgba(0,0,0,0.5)`,
            }}
          >
            <div style={{ ...headStyle(t, size), color, lineHeight: 1, whiteSpace: "nowrap", paddingRight: "0.04em" }}>{word}</div>
          </div>
          {sub && (
            <div
              style={{
                fontFamily: t.fonts.ui,
                fontWeight: 600,
                fontSize: 40,
                color: "#E4E4E4",
                maxWidth: 1300,
                textAlign: "center",
                marginTop: 18,
                opacity: ease(frame, AT + 9, AT + 17, 0, 1),
                transform: `translateY(${ease(frame, AT + 9, AT + 17, 18, 0)}px)`,
                textShadow: "0 4px 18px rgba(0,0,0,0.6)",
              }}
            >
              {sub}
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
