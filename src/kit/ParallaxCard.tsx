// ============================================================
// PARALLAX CARD — 2,5D en 3 capas que se mueven a distinta velocidad:
//   1) fondo = el propio clip, desenfocado y oscurecido (0,3×)
//   2) nombre fantasma gigante con contorno (0,6×)
//   3) coche recortado con sombra de contacto (1×)
// + rótulo del nombre abajo a la izquierda y la línea de acento.
// ============================================================
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { ease, clamp } from "./primitives";
import { kitHexA } from "./themeCore";

export const ParallaxCard: React.FC<{ name: string; sub?: string; cut: string; bg: string; bgStart?: number; bgIsImage?: boolean; ghost?: string }> = ({
  name,
  sub,
  cut,
  bg,
  bgStart = 0,
  bgIsImage,
  ghost,
}) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const TRAVEL = 220; // recorrido de la "cámara" (px) en todo el plano
  const cam = interpolate(frame, [0, durationInFrames], [TRAVEL / 2, -TRAVEL / 2]);
  const enter = spring({ frame, fps, config: { damping: 17, stiffness: 90 } });
  const carIn = interpolate(enter, [0, 1], [900, 0]);
  const isImg = bgIsImage ?? /\.(png|jpe?g|webp)$/i.test(bg);
  const ghostTxt = (ghost ?? name.split(" ")[0]).toUpperCase();
  const label = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0d0d0d" }}>
      {/* capa 1: fondo del clip (0,3×) */}
      <AbsoluteFill style={{ transform: `translateX(${cam * 0.3}px) scale(1.18)` }}>
        {isImg ? (
          <Img src={staticFile(bg)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(16px) brightness(0.42) saturate(0.85)" }} />
        ) : (
          <OffthreadVideo src={staticFile(bg)} muted startFrom={Math.round(bgStart * fps)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(16px) brightness(0.42) saturate(0.85)" }} />
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0) 40%, rgba(10,10,10,0.75) 100%)` }} />
      {/* capa 2: nombre fantasma (0,6×) */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 120, transform: `translateX(${cam * 0.6}px)` }}>
        <div style={{ ...headStyle(t, 360), color: "transparent", WebkitTextStroke: `3px rgba(255,255,255,0.16)`, whiteSpace: "nowrap", opacity: ease(frame, 0, 12, 0, 1) }}>{ghostTxt}</div>
      </AbsoluteFill>
      {/* capa 3: coche (1×) con sombra de contacto */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 170 }}>
        <div style={{ position: "relative", width: 1020, height: 480, transform: `translateX(${cam + carIn}px)` }}>
          <div style={{ position: "absolute", left: "10%", right: "10%", bottom: -10, height: 54, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,0.9), rgba(0,0,0,0))", filter: "blur(7px)" }} />
          <Img src={staticFile(cut)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", objectPosition: "center bottom", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
        </div>
      </AbsoluteFill>
      {/* rótulo */}
      <div style={{ position: "absolute", left: 100, bottom: 96, display: "flex", flexDirection: "column", gap: 12, opacity: interpolate(label, [0, 0.3], [0, 1], clamp), transform: `translateX(${interpolate(label, [0, 1], [-60, 0])}px)` }}>
        <div style={{ ...headStyle(t, 78), color: t.text, textShadow: "0 8px 26px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{name}</div>
        {sub && <div style={{ ...labelStyle(t, 22, "#DDDDDD"), letterSpacing: "0.28em" }}>{sub}</div>}
      </div>
      {/* línea de acento */}
      <div style={{ position: "absolute", left: "-6%", bottom: 52, width: `${ease(frame, 2, 18, 0, 112)}%`, height: 3, background: t.accent, boxShadow: `0 0 14px ${kitHexA(t.accent, 0.45)}`, transform: "rotate(-0.7deg)", transformOrigin: "left center" }} />
    </AbsoluteFill>
  );
};
