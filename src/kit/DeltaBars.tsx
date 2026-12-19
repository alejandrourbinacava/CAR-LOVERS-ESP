// ============================================================
// DELTA BARS — dos columnas verticales (antes / ahora) que crecen
// con conteo ascendente y un "+102 %" gigante que entra de golpe.
// Verde si el cambio es bueno, rojo si es malo (goodIsUp).
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { PlainBG, ease, clamp, BlockTitle, fitSize, KitSfx, fmtNum } from "./primitives";
import type { DeltaPoint } from "./types";
import { kitHexA } from "./themeCore";

export const DeltaBars: React.FC<{
  title: string;
  a: DeltaPoint;
  b: DeltaPoint;
  prefix?: string;
  suffix?: string;
  delta?: string;
  goodIsUp?: boolean;
  source?: string;
  locale?: string;
}> = ({ title, a, b, prefix = "", suffix = "", delta, goodIsUp = true, source, locale = "es-ES" }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(a.value, b.value, 1);
  const MAXH = 520;
  const grow = ease(frame, 6, 32, 0, 1);
  const pct = a.value ? ((b.value - a.value) / a.value) * 100 : 0;
  const up = b.value >= a.value;
  const good = up === goodIsUp;
  const col = good ? t.good : t.bad;
  const en = locale.startsWith("en");
  const deltaTxt = delta ?? `${pct >= 0 ? "+" : "−"}${fmtNum(Math.abs(pct), locale, Math.abs(pct) < 10 ? 1 : 0)}${en ? "%" : " %"}`;
  const SLAM = 34;
  const s = spring({ frame: frame - SLAM, fps, config: { damping: 10, stiffness: 260, mass: 0.6 } });
  const decimals = (v: number) => (Math.abs(v - Math.round(v)) < 1e-9 ? 0 : Math.abs(v * 10 - Math.round(v * 10)) < 1e-6 ? 1 : 2);

  // mismos decimales en las dos columnas: "1,94" y "1,10"
  const dec = Math.max(decimals(a.value), decimals(b.value));
  // textos largos: una línea por tramo ("10 YEARS · NO MILE LIMIT") y al tamaño que quepa
  const dLines = deltaTxt.length > 12 && deltaTxt.includes(" · ") ? deltaTxt.split(" · ") : [deltaTxt];
  const dSize = Math.min(...dLines.map((l) => fitSize(l, 800, 250, 60)));

  const Col = ({ p, color, i }: { p: DeltaPoint; color: string; i: number }) => {
    const h = (p.value / max) * MAXH * grow;
    const shown = p.value * grow;
    return (
      <div style={{ width: 220, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: MAXH + 110 }}>
        <div style={{ ...headStyle(t, 58), color: i === 1 ? t.text : "#CFCFCF", marginBottom: 16, whiteSpace: "nowrap" }}>
          {prefix}
          {fmtNum(shown, locale, dec)}
          {suffix}
        </div>
        <div style={{ width: 200, height: h, background: color, borderRadius: "6px 6px 0 0", boxShadow: i === 1 ? `0 0 40px ${kitHexA(color, 0.35)}` : undefined }} />
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PlainBG />
      <div style={{ position: "absolute", top: 64, left: 110 }}>
        <BlockTitle text={title} size={fitSize(title, 1640, 66)} />
      </div>
      {/* columnas */}
      <div style={{ position: "absolute", left: 260, top: 230, display: "flex", gap: 90, alignItems: "flex-end" }}>
        <Col p={a} color="#5A5A5A" i={0} />
        <Col p={b} color={col} i={1} />
      </div>
      {/* eje base + etiquetas */}
      <div style={{ position: "absolute", left: 230, width: 680, top: 230 + MAXH + 110, height: 3, background: "rgba(255,255,255,0.35)" }} />
      <div style={{ position: "absolute", left: 260, top: 230 + MAXH + 130, display: "flex", gap: 90 }}>
        {[a, b].map((p, i) => (
          <div key={i} style={{ width: 300, margin: "0 -40px", textAlign: "center", ...labelStyle(t, p.label.length > 24 ? 18 : p.label.length > 12 ? 21 : 26, i === 1 ? "#F0F0F0" : t.muted), letterSpacing: p.label.length > 12 ? "0.08em" : "0.2em", whiteSpace: "normal", lineHeight: 1.3 }}>
            {p.label}
          </div>
        ))}
      </div>
      {/* delta gigante */}
      <div style={{ position: "absolute", left: 1000, right: 80, top: 230, height: 520, justifyContent: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            ...headStyle(t, dSize),
            textAlign: "center",
            color: col,
            lineHeight: 1,
            whiteSpace: "nowrap",
            opacity: interpolate(frame - SLAM, [0, 2], [0, 1], clamp),
            transform: `scale(${interpolate(s, [0, 1], [1.35, 1])})`,
            textShadow: `0 0 60px ${kitHexA(col, 0.35)}`,
            paddingRight: "0.05em",
          }}
        >
          {dLines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
        <div style={{ ...labelStyle(t, a.label.length + b.label.length > 26 ? 22 : 26, "#DADADA"), marginTop: 26, textAlign: "center", lineHeight: 1.5, whiteSpace: "normal", maxWidth: 820, letterSpacing: a.label.length + b.label.length > 26 ? "0.12em" : "0.3em", opacity: ease(frame, SLAM + 6, SLAM + 14, 0, 1) }}>
          {a.label} → {b.label}
        </div>
      </div>
      {source && <div style={{ position: "absolute", right: 110, bottom: 104, fontFamily: t.fonts.ui, fontWeight: 600, fontSize: 20, color: "#8D8D8D", letterSpacing: "0.04em" }}>{source}</div>}
      <KitSfx src="impact" at={SLAM + 1} volume={0.45} />
    </AbsoluteFill>
  );
};
