// ============================================================
// VS SPECS — duelo con dos recortes, círculo "VS", divisoria
// vertical que crece desde arriba y filas de specs (una cada 8
// fotogramas, con tic). El valor ganador va en verde.
// ============================================================
import React from "react";
import { AbsoluteFill, Img, staticFile, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { PlainBG, KitSfx, ease, clamp, fitSize } from "./primitives";
import type { VsRow, VsSide } from "./types";
import { kitHexA } from "./themeCore";

const Car: React.FC<{ side: VsSide; dir: 1 | -1; at: number; flip?: boolean }> = ({ side, dir, at, flip }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - at, fps, config: { damping: 16, stiffness: 120 } });
  const float = Math.sin((frame + (dir > 0 ? 0 : 40)) / 30) * 4;
  if (!side.cut)
    return (
      <div style={{ width: 760, height: 430, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateX(${interpolate(p, [0, 1], [dir * -300, 0])}px)`, opacity: interpolate(p, [0, 0.25], [0, 1], clamp) }}>
        <div style={{ ...headStyle(t, fitSize(side.name, 620, 150, 54)), color: t.text, whiteSpace: "nowrap" }}>{side.name}</div>
      </div>
    );
  return (
    <div style={{ position: "relative", width: 760, height: 430, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
      <div style={{ position: "relative", width: 640, height: 300, transform: `translateX(${interpolate(p, [0, 1], [dir * -520, 0])}px) translateY(${float}px)`, opacity: interpolate(p, [0, 0.25], [0, 1], clamp) }}>
        <div style={{ position: "absolute", left: "10%", right: "10%", bottom: -6, height: 34, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,0.8), rgba(0,0,0,0))", filter: "blur(6px)" }} />
        {side.cut && (
          <Img
            src={staticFile(side.cut)}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", objectPosition: "center bottom", transform: flip ? "scaleX(-1)" : undefined, filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.55))" }}
          />
        )}
      </div>
      <div
        style={{
          ...headStyle(t, fitSize(side.name, 700, 58, 34)),
          color: t.text,
          marginTop: 26,
          whiteSpace: "nowrap",
          opacity: ease(frame, at + 8, at + 16, 0, 1),
          transform: `translateY(${ease(frame, at + 8, at + 16, 16, 0)}px)`,
        }}
      >
        {side.name}
      </div>
    </div>
  );
};

export const VsSpecs: React.FC<{ a: VsSide; b: VsSide; rows: VsRow[]; vsLabel?: string; title?: string; flipB?: boolean }> = ({
  a,
  b,
  rows,
  vsLabel = "VS",
  title,
  flipB = false,
}) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineH = ease(frame, 4, 22, 0, 1);
  const vs = spring({ frame: frame - 12, fps, config: { damping: 10, stiffness: 220, mass: 0.7 } });
  const ROW0 = 26;
  const list = rows.slice(0, 4);
  const rowH = list.length >= 4 ? 82 : 92;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PlainBG />
      {title && (
        <div style={{ position: "absolute", top: 46, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ ...labelStyle(t, 24), opacity: ease(frame, 0, 10, 0, 1) }}>{title}</div>
        </div>
      )}
      {/* divisoria vertical */}
      <div style={{ position: "absolute", left: 958, top: title ? 104 : 60, width: 4, height: (title ? 866 : 910) * lineH, background: t.accent, boxShadow: `0 0 18px ${kitHexA(t.accent, 0.5)}` }} />
      {/* coches */}
      <div style={{ position: "absolute", top: 70, left: 0, right: 0, display: "flex", justifyContent: "space-between", padding: "0 60px" }}>
        <Car side={a} dir={1} at={0} />
        <Car side={b} dir={-1} at={4} flip={flipB} />
      </div>
      {/* VS */}
      <div style={{ position: "absolute", left: 960 - 82, top: 210, width: 164, height: 164, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${vs})` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: t.accent, boxShadow: `0 0 0 10px ${t.bgB}, 0 0 0 13px ${kitHexA(t.accent, 0.5)}, 0 18px 40px rgba(0,0,0,0.5)` }} />
        <div style={{ ...headStyle(t, 78), color: t.onAccent, position: "relative", paddingRight: "0.05em" }}>{vsLabel}</div>
      </div>
      <KitSfx src="impact" at={13} volume={0.35} />
      {/* filas de specs */}
      <div style={{ position: "absolute", left: 140, right: 140, top: 560, display: "flex", flexDirection: "column", gap: 10 }}>
        {list.map((r, i) => {
          const at = ROW0 + i * 8;
          const p = ease(frame, at, at + 8, 0, 1);
          const winA = r.win === "a";
          const winB = r.win === "b";
          const val = (txt: string, win: boolean, align: "flex-end" | "flex-start") => (
            <div style={{ flex: 1, display: "flex", justifyContent: align, alignItems: "center", gap: 14, padding: "0 34px" }}>
              <div style={{ ...headStyle(t, fitSize(txt, 560, 60, 30)), color: win ? t.good : "#E8E8E8", opacity: win || !r.win ? 1 : 0.72, whiteSpace: "nowrap", order: align === "flex-end" ? 0 : 1 }}>{txt}</div>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: t.good, opacity: win ? 1 : 0, order: align === "flex-end" ? 1 : 0, boxShadow: `0 0 12px ${kitHexA(t.good, 0.8)}` }} />
            </div>
          );
          return (
            <div
              key={i}
              style={{
                height: rowH,
                display: "flex",
                alignItems: "center",
                background: i % 2 === 0 ? "rgba(255,255,255,0.045)" : "rgba(255,255,255,0.02)",
                borderRadius: 8,
                opacity: p,
                transform: `translateY(${(1 - p) * 26}px)`,
              }}
            >
              <KitSfx src="tick" at={at} volume={0.35} />
              {val(r.a, winA, "flex-end")}
              <div style={{ width: 300, display: "flex", justifyContent: "center" }}>
                <div style={{ ...labelStyle(t, fitSize(r.label, 262, 22, 13, 1.08), "#EDEDED"), background: t.bgA, padding: "10px 0 10px 0.42em", width: 280, textAlign: "center", borderRadius: 6, border: `1px solid ${kitHexA(t.accent, 0.35)}` }}>{r.label}</div>
              </div>
              {val(r.b, winB, "flex-start")}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
