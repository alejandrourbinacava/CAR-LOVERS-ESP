// ============================================================
// SPEC SHEET — ficha de specs: recorte a un lado (sombra de contacto)
// y al otro el nombre en cursiva con subrayado de acento y chips
// oscuros con borde de acento que entran escalonados cada 6 f.
// Prefijos en un chip: "+ " = bueno (verde), "! " = ojo (amarillo),
// "- " = malo (rojo). También lo usa ModelCard con mode="spec".
// ============================================================
import React from "react";
import { AbsoluteFill, Img, staticFile, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { PlainBG, ease, clamp, KitIcon, KitSfx } from "./primitives";

export function chipTone(s: string): { text: string; tone: "good" | "warn" | "bad" | null } {
  const m = /^([+!\-✓⚠✗])\s+(.*)$/.exec(s);
  if (!m) return { text: s, tone: null };
  const k = m[1];
  return { text: m[2], tone: k === "+" || k === "✓" ? "good" : k === "!" || k === "⚠" ? "warn" : "bad" };
}

export const SpecSheet: React.FC<{ name: string; sub?: string; chips: string[]; cut?: string; side?: "left" | "right"; bg?: boolean }> = ({
  name,
  sub,
  chips,
  cut,
  side = "left",
  bg = true,
}) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const dir = side === "left" ? -1 : 1;
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const carX = interpolate(enter, [0, 1], [dir * 700, 0]);
  const par = interpolate(frame, [0, durationInFrames], [0, -dir * 30]);
  const nameP = spring({ frame: frame - 6, fps, config: { damping: 18, stiffness: 170 } });
  const list = chips.slice(0, 5);
  const CH0 = 16;

  const carBlock = (
    <div style={{ position: "relative", width: 900, height: 520, transform: `translateX(${carX + par}px)`, opacity: interpolate(enter, [0, 0.2], [0, 1], clamp) }}>
      {/* plataforma sutil */}
      <div style={{ position: "absolute", left: "4%", right: "4%", bottom: 18, height: 90, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,255,255,0.06), rgba(255,255,255,0))" }} />
      <div style={{ position: "absolute", left: "12%", right: "12%", bottom: 34, height: 40, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,0.85), rgba(0,0,0,0))", filter: "blur(6px)" }} />
      {cut && (
        <Img
          src={staticFile(cut)}
          style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 50, width: "100%", height: 470, objectFit: "contain", objectPosition: "center bottom", filter: "drop-shadow(0 26px 30px rgba(0,0,0,0.55))" }}
        />
      )}
    </div>
  );

  const textBlock = (
    <div style={{ width: 760, display: "flex", flexDirection: "column", gap: 18 }}>
      <div
        style={{
          ...headStyle(t, name.length > 16 ? 82 : 100),
          color: t.text,
          opacity: interpolate(nameP, [0, 0.3], [0, 1], clamp),
          transform: `translateX(${interpolate(nameP, [0, 1], [dir * -50, 0])}px)`,
          textShadow: "0 8px 26px rgba(0,0,0,0.5)",
        }}
      >
        {name}
      </div>
      <div style={{ height: 8, width: 300 * ease(frame, 12, 24, 0, 1), background: t.accent, transform: "skewX(-14deg)" }} />
      {sub && <div style={{ ...labelStyle(t, 22), letterSpacing: "0.28em", opacity: ease(frame, 14, 22, 0, 1) }}>{sub}</div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
        {list.map((c, i) => {
          const at = CH0 + i * 6;
          const p = spring({ frame: frame - at, fps, config: { damping: 18, stiffness: 190 } });
          const { text, tone } = chipTone(c);
          const tc = tone === "good" ? t.good : tone === "warn" ? t.warn : tone === "bad" ? t.bad : t.accent;
          return (
            <div
              key={i}
              style={{
                alignSelf: "flex-start",
                display: "flex",
                alignItems: "center",
                gap: 16,
                background: "rgba(36,36,36,0.92)",
                borderLeft: `6px solid ${tc}`,
                borderRadius: 6,
                padding: "14px 28px 14px 22px",
                fontFamily: t.fonts.ui,
                fontWeight: 700,
                fontSize: 34,
                color: "#F4F4F4",
                boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
                opacity: interpolate(p, [0, 0.3], [0, 1], clamp),
                transform: `translateX(${interpolate(p, [0, 1], [dir * -120, 0])}px)`,
              }}
            >
              <KitSfx src="tick" at={at} volume={0.25} on={i < 3} />
              {tone && <KitIcon kind={tone === "good" ? "check" : tone === "warn" ? "warn" : "cross"} size={32} color={tc} />}
              {text}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {bg && <PlainBG />}
      <KitSfx src="swipe" at={0} volume={0.35} />
      {/* nombre fantasma detrás (capa de profundidad, deriva en sentido contrario) */}
      <AbsoluteFill style={{ alignItems: side === "left" ? "flex-start" : "flex-end", justifyContent: "flex-start", padding: "60px 40px", transform: `translateX(${-par * 1.8}px)` }}>
        <div style={{ ...headStyle(t, 300), color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.07)", whiteSpace: "nowrap", opacity: ease(frame, 0, 14, 0, 1) }}>{(name.split(" ")[0] || name).toUpperCase()}</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ flexDirection: side === "left" ? "row" : "row-reverse", alignItems: "center", justifyContent: "space-between", padding: "0 90px 40px" }}>
        {carBlock}
        {textBlock}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
