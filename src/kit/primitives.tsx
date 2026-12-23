// ============================================================
// MOTION KIT — piezas comunes: fondo grafito, sonido, iconos,
// título "/ ETIQUETA", desenfoque de movimiento horizontal.
// ============================================================
import React, { useId } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, interpolate, useCurrentFrame, Easing } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { kitHexA } from "./themeCore";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = (f: number, a: number, b: number, from: number, to: number, fn: (t: number) => number = Easing.out(Easing.cubic)) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing: fn });

// Fondo grafito: degradado diagonal + viñeta + luz suave que deriva + línea de acento inferior (sello de marca).
export const PlainBG: React.FC<{ line?: boolean; drawIn?: boolean }> = ({ line = true, drawIn = true }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const lx = 30 + Math.sin(frame / 70) * 6;
  const lineW = drawIn ? ease(frame, 2, 18, 0, 112) : 112;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${t.bgA} 0%, ${t.bgB} 52%, #181818 100%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(55% 60% at ${lx}% 22%, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0) 70%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(85% 85% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      {line && (
        <div
          style={{
            position: "absolute",
            left: "-6%",
            bottom: 52,
            width: `${lineW}%`,
            height: 3,
            background: t.accent,
            boxShadow: `0 0 14px ${kitHexA(t.accent, 0.45)}`,
            transform: "rotate(-0.7deg)",
            transformOrigin: "left center",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// Sonido del kit (respeta theme.sfx). `at` en fotogramas.
export const KitSfx: React.FC<{ src: "impact" | "whoosh" | "tick" | "swipe" | "algo" | "glitch"; at?: number; volume?: number; on?: boolean }> = ({
  src,
  at = 0,
  volume = 0.5,
  on = true,
}) => {
  const t = useKitTheme();
  if (!t.sfx || !on) return null;
  return (
    <Sequence from={Math.max(0, Math.round(at))} durationInFrames={45} layout="none">
      <Audio src={staticFile(`assets/sfx/${src}.mp3`)} volume={volume} />
    </Sequence>
  );
};

// Iconos dibujados en SVG (no dependen de que la fuente tenga ✓ ⚠ ✗).
export const KitIcon: React.FC<{ kind: "check" | "warn" | "cross" | "dot"; size?: number; color: string; fg?: string }> = ({ kind, size = 40, color, fg = "#111" }) => {
  const s = size;
  if (kind === "warn")
    return (
      <svg width={s} height={s} viewBox="0 0 40 40">
        <path d="M20 3 L38 35 L2 35 Z" fill={color} stroke={color} strokeWidth={3} strokeLinejoin="round" />
        <rect x={18} y={13} width={4} height={12} rx={2} fill={fg} />
        <circle cx={20} cy={30} r={2.4} fill={fg} />
      </svg>
    );
  return (
    <svg width={s} height={s} viewBox="0 0 40 40">
      <circle cx={20} cy={20} r={19} fill={color} />
      {kind === "check" && <path d="M11 20.5 L17.5 27 L29.5 13.5" fill="none" stroke={fg} strokeWidth={4.4} strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "cross" && <path d="M13 13 L27 27 M27 13 L13 27" fill="none" stroke={fg} strokeWidth={4.4} strokeLinecap="round" />}
      {kind === "dot" && <circle cx={20} cy={20} r={6} fill={fg} />}
    </svg>
  );
};

// Signo ≠ dibujado (no todas las fuentes lo traen).
export const NotEqual: React.FC<{ size: number; color: string }> = ({ size, color }) => {
  const w = size * 0.55;
  const bar = Math.max(6, size * 0.085);
  return (
    <span style={{ display: "inline-block", position: "relative", width: w, height: size * 0.62, verticalAlign: "middle", marginRight: size * 0.12 }}>
      <span style={{ position: "absolute", left: 0, right: 0, top: "26%", height: bar, background: color, borderRadius: 2 }} />
      <span style={{ position: "absolute", left: 0, right: 0, top: "62%", height: bar, background: color, borderRadius: 2 }} />
      <span style={{ position: "absolute", left: "44%", top: "-8%", width: bar, height: "116%", background: color, borderRadius: 2, transform: "rotate(28deg)" }} />
    </span>
  );
};

// Título de bloque "/ PRECIO": barra de acento + texto en cursiva.
export const BlockTitle: React.FC<{ text: string; size?: number; delay?: number }> = ({ text, size = 64, delay = 0 }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame() - delay;
  const p = ease(frame, 0, 10, 0, 1);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <div style={{ width: 12, height: size * 0.9, background: t.accent, transform: `skewX(-14deg) scaleY(${p})`, transformOrigin: "bottom" }} />
      <div style={{ ...headStyle(t, size), color: t.text, clipPath: `inset(-0.35em ${100 - p * 112}% -0.35em 0)`, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

export const SpacedLabel: React.FC<{ text: string; size?: number; color?: string; style?: React.CSSProperties }> = ({ text, size, color, style }) => {
  const t = useKitTheme();
  return <div style={{ ...labelStyle(t, size, color), ...style }}>{text}</div>;
};

// Desenfoque de movimiento horizontal real (SVG feGaussianBlur con desviación solo en X).
export const MotionBlurX: React.FC<{ amount: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ amount, children, style }) => {
  const id = useId().replace(/:/g, "");
  const a = Math.max(0, amount);
  return (
    <AbsoluteFill style={style}>
      {a > 0.3 && (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={`mbx${id}`} x="-20%" y="-5%" width="140%" height="110%">
            <feGaussianBlur stdDeviation={`${a} 0`} />
          </filter>
        </svg>
      )}
      <AbsoluteFill style={{ filter: a > 0.3 ? `url(#mbx${id})` : undefined }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// Tamaño que cabe en `width` px para un texto en una línea (cabecera condensada en mayúsculas ≈ 0,5 em por letra).
export const fitSize = (text: string, width: number, max: number, min = 24, em = 0.5) => Math.max(min, Math.min(max, Math.floor(width / Math.max(1, text.length * em))));

// Texto con palabras marcadas *así* en color de acento.
export function splitAccent(text: string): { w: string; acc: boolean }[] {
  const out: { w: string; acc: boolean }[] = [];
  let acc = false;
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    let w = raw;
    const open = w.startsWith("*");
    if (open) {
      acc = true;
      w = w.slice(1);
    }
    // cierre aunque lleve puntuación detrás: *válvulas*? · *together*?
    const m = /^(.*)\*([^\p{L}\p{N}*]*)$/u.exec(w);
    const close = !!m;
    if (m) w = m[1] + m[2];
    out.push({ w, acc });
    if (close) acc = false;
  }
  return out;
}

// Formato de números según idioma (es: 13.600 · en: 13,600).
export function fmtNum(n: number, locale = "es-ES", decimals = 0): string {
  const s = n.toFixed(decimals);
  const [i, d] = s.split(".");
  const T = locale.startsWith("en") ? "," : ".";
  const D = locale.startsWith("en") ? "." : ",";
  const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, T);
  return d ? `${ii}${D}${d}` : ii;
}
