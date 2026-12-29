// ============================================================
// RANK SLAM — golpe de puesto: banda diagonal de acento (−8°) que
// entra en 8 fotogramas, "PUESTO" espaciado y número gigante en
// cursiva (escala 1,4 → 1 con desenfoque de movimiento y rebote).
// Nombre del modelo con 9 fotogramas de retardo.
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { PlainBG, KitSfx, ease, clamp, MotionBlurX } from "./primitives";
import { kitHexA } from "./themeCore";

export const RankSlam: React.FC<{ rank: string; name: string; sub?: string; label?: string; bg?: boolean }> = ({
  rank,
  name,
  sub,
  label = "PUESTO",
  bg = true,
}) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const band = ease(frame, 0, 8, 0, 1);
  const NUM_AT = 5;
  const p = spring({ frame: frame - NUM_AT, fps, config: { damping: 11, stiffness: 230, mass: 0.6 } });
  const scale = interpolate(p, [0, 1], [1.4, 1]);
  const numX = interpolate(frame - NUM_AT, [0, 6], [140, 0], clamp);
  const blur = interpolate(frame - NUM_AT, [0, 6], [26, 0], clamp);
  const numOp = interpolate(frame - NUM_AT, [0, 2], [0, 1], clamp);
  const NAME_AT = NUM_AT + 9;
  const n = spring({ frame: frame - NAME_AT, fps, config: { damping: 18, stiffness: 170 } });
  const lab = ease(frame, 2, 12, 0, 1);
  const drift = interpolate(frame, [0, 90], [0, -18]);
  const shake = frame >= NUM_AT + 3 && frame < NUM_AT + 7 ? ((frame % 2) * 2 - 1) * 4 : 0;
  const digits = rank.replace(/\s/g, "").length;
  const numSize = digits >= 3 ? 330 : digits === 2 ? 400 : 460;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {bg && <PlainBG />}
      <KitSfx src="whoosh" at={0} volume={0.35} />
      <KitSfx src="impact" at={NUM_AT + 2} volume={0.6} />
      <AbsoluteFill style={{ transform: `translateY(${shake}px)` }}>
        {/* banda diagonal */}
        <div style={{ position: "absolute", left: "-20%", width: "140%", top: 470, height: 210, transform: `rotate(-8deg) translateX(${drift}px)` }}>
          <div
            style={{
              width: "100%",
              height: "100%",
              background: t.accent,
              transform: `scaleX(${band})`,
              transformOrigin: "left center",
              boxShadow: `0 20px 60px ${kitHexA("#000000", 0.45)}`,
            }}
          />
        </div>
        {/* fina línea paralela (detalle editorial) */}
        <div style={{ position: "absolute", left: "-20%", width: "140%", top: 718, height: 3, transform: `rotate(-8deg) translateX(${-drift}px)` }}>
          <div style={{ width: "100%", height: "100%", background: kitHexA(t.accent, 0.6), transform: `scaleX(${ease(frame, 4, 14, 0, 1)})`, transformOrigin: "right center" }} />
        </div>
        {/* PUESTO */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", opacity: lab, transform: `translateY(${(1 - lab) * -20}px)` }}>
          <div style={{ ...labelStyle(t, 30, "#E6E6E6"), paddingLeft: "0.42em" }}>{label}</div>
        </div>
        {/* número gigante */}
        <MotionBlurX amount={blur}>
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 60 }}>
            <div
              style={{
                ...headStyle(t, numSize),
                lineHeight: 1,
                color: "#FFFFFF",
                opacity: numOp,
                transform: `translateX(${numX}px) scale(${scale})`,
                textShadow: `0 14px 0 ${kitHexA("#000000", 0.22)}, 0 24px 60px rgba(0,0,0,0.55)`,
                paddingRight: "0.06em",
              }}
            >
              {rank}
            </div>
          </AbsoluteFill>
        </MotionBlurX>
        {/* nombre del modelo */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 800,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              ...headStyle(t, 92),
              color: t.text,
              whiteSpace: "nowrap",
              opacity: interpolate(n, [0, 0.3], [0, 1], clamp),
              transform: `translateX(${interpolate(n, [0, 1], [-60, 0])}px)`,
              clipPath: `inset(-20% ${interpolate(n, [0, 1], [100, -12], clamp)}% -20% 0)`,
              textShadow: "0 8px 30px rgba(0,0,0,0.6)",
            }}
          >
            {name}
          </div>
          {sub && (
            <div style={{ ...labelStyle(t, 24), letterSpacing: "0.3em", opacity: ease(frame, NAME_AT + 6, NAME_AT + 14, 0, 1) }}>{sub}</div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
