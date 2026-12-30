// ============================================================
// INTRO GRID — los N modelos del vídeo en tarjetas con su recorte,
// escalonadas cada 4 fotogramas, y el título palabra a palabra
// (*palabra* = en color de acento). Sirve también de recapitulación.
// ============================================================
import React from "react";
import { AbsoluteFill, Img, staticFile, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { PlainBG, ease, clamp, splitAccent, KitSfx } from "./primitives";
import type { GridItem } from "./types";
import { kitHexA } from "./themeCore";

export const IntroGrid: React.FC<{ title: string; kicker?: string; items: GridItem[]; stagger?: number }> = ({ title, kicker, items, stagger = 4 }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const list = items.slice(0, 12);
  const n = list.length;
  const cols = n <= 4 ? n : n <= 6 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : 6;
  const rowsN = Math.ceil(n / cols);
  const W = 1700;
  const gap = 22;
  const cardW = Math.floor((W - gap * (cols - 1)) / cols);
  const areaH = 690;
  const cardH = Math.min(Math.floor((areaH - gap * (rowsN - 1)) / rowsN), Math.round(cardW * (items.some((i) => i.cut) ? 0.78 : 0.9)), items.some((i) => i.cut) ? 999 : 420);
  const hasCuts = list.some((i) => i.cut);
  const words = splitAccent(title);
  const TITLE_AT = 2;
  const CARDS_AT = 8;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PlainBG />
      <div style={{ position: "absolute", top: 96, left: 110, right: 110, display: "flex", flexDirection: "column", gap: 14 }}>
        {kicker && <div style={{ ...labelStyle(t, 22), opacity: ease(frame, 0, 8, 0, 1) }}>{kicker}</div>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0 0.25em", ...headStyle(t, 84) }}>
          {words.map((w, i) => {
            const p = spring({ frame: frame - TITLE_AT - i * 3, fps, config: { damping: 16, stiffness: 190 } });
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  color: w.acc ? t.accent : t.text,
                  opacity: interpolate(p, [0, 0.35], [0, 1], clamp),
                  transform: `translateY(${interpolate(p, [0, 1], [40, 0])}px)`,
                  filter: p < 0.97 ? `blur(${interpolate(p, [0, 1], [10, 0])}px)` : undefined,
                }}
              >
                {w.w}
              </span>
            );
          })}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: (1920 - W) / 2,
          width: W,
          top: 270 + (areaH - (cardH * rowsN + gap * (rowsN - 1))) / 2,
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, ${cardW}px)`,
          gap,
        }}
      >
        {list.map((it, i) => {
          const at = CARDS_AT + i * stagger;
          const p = spring({ frame: frame - at, fps, config: { damping: 15, stiffness: 170 } });
          return (
            <div
              key={i}
              style={{
                height: cardH,
                position: "relative",
                borderRadius: 14,
                background: "linear-gradient(180deg, #262626 0%, #1b1b1b 100%)",
                border: "1px solid rgba(255,255,255,0.08)",
                overflow: "hidden",
                opacity: interpolate(p, [0, 0.3], [0, 1], clamp),
                transform: `translateY(${interpolate(p, [0, 1], [36, 0])}px) scale(${interpolate(p, [0, 1], [0.86, 1])})`,
                boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
              }}
            >
              <KitSfx src="tick" at={at} volume={0.18} on={i % 2 === 0} />
              {it.cut && (
                <Img
                  src={staticFile(it.cut)}
                  style={{ position: "absolute", left: "7%", right: "7%", top: "16%", width: "86%", height: "56%", objectFit: "contain", filter: "drop-shadow(0 12px 14px rgba(0,0,0,0.55))" }}
                />
              )}
              {it.rank && it.cut && <div style={{ position: "absolute", left: 16, top: 8, ...headStyle(t, Math.min(56, cardH * 0.2)), color: t.accent }}>{it.rank}</div>}
              {it.rank && !it.cut && (
                <div style={{ position: "absolute", left: 0, right: 0, top: "6%", height: "52%", display: "flex", alignItems: "center", justifyContent: "center", ...headStyle(t, Math.min(190, cardH * 0.5)), lineHeight: 1, color: t.accent, textShadow: `0 0 50px ${kitHexA(t.accent, 0.35)}` }}>{it.rank}</div>
              )}
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: kitHexA(t.accent, 0.9), transform: `scaleX(${ease(frame, at + 4, at + 14, 0, 1)})`, transformOrigin: "left" }} />
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  right: 14,
                  bottom: 16,
                  fontFamily: t.fonts.ui,
                  fontWeight: 800,
                  fontSize: hasCuts ? Math.max(17, Math.min(26, cardW / 12)) : Math.max(24, Math.min(38, cardW / 11)),
                  lineHeight: 1.2,
                  ...(hasCuts ? {} : { top: "58%", display: "flex", alignItems: "center", justifyContent: "center" }),
                  color: "#F2F2F2",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  textAlign: "center",
                  whiteSpace: hasCuts ? "nowrap" : "normal",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {it.name}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
