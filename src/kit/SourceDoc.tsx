// ============================================================
// SOURCE DOC — tarjeta de papel inclinada 2° con la cabecera de la
// fuente (OCU, TÜV, ANFAC, DGT…), líneas que se escriben solas y
// un resaltador de acento que barre el dato clave en 10 fotogramas.
// El dato a resaltar se marca en la línea con [[corchetes dobles]].
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, labelStyle } from "./VideoTheme";
import { PlainBG, ease, clamp, KitSfx } from "./primitives";
import { kitHexA } from "./themeCore";

type Seg = { s: string; hl: boolean };
const parse = (line: string): Seg[] => {
  const out: Seg[] = [];
  const re = /\[\[(.+?)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ s: line.slice(last, m.index), hl: false });
    out.push({ s: m[1], hl: true });
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push({ s: line.slice(last), hl: false });
  return out;
};


export const SourceDoc: React.FC<{ source: string; title?: string; lines: string[]; footer?: string; label?: string }> = ({
  source,
  title,
  lines,
  footer,
  label = "FUENTE",
}) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const totalChars = lines.reduce((a, l) => a + l.replace(/\[\[|\]\]/g, "").length, 0);
  // caracteres por fotograma: al menos 2,2; más rápido si el texto es largo (termina hacia el 55 % del plano)
  const CPF = Math.max(2.2, totalChars / Math.max(20, durationInFrames * 0.55 - 12));
  const enter = spring({ frame, fps, config: { damping: 17, stiffness: 120 } });
  const rot = interpolate(enter, [0, 1], [7, 2]);
  const y = interpolate(enter, [0, 1], [160, 0]);

  // calendario de tecleo: cada línea empieza cuando termina la anterior (+3 f)
  const parsed = lines.map(parse);
  const starts: number[] = [];
  let cur = 12;
  for (const segs of parsed) {
    starts.push(cur);
    const n = segs.reduce((a, s) => a + s.s.length, 0);
    cur += Math.ceil(n / CPF) + 3;
  }
  // el resaltador barre tras terminar la línea que lo contiene
  const highlightLine = parsed.findIndex((segs) => segs.some((s) => s.hl));

  // highlight accent: mezcla con el papel para que el texto negro siga legible
  const hlColor = kitHexA(t.accent, 0.55);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PlainBG />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 30 }}>
        <div style={{ transform: `translateY(${y}px) rotate(${rot}deg)`, opacity: interpolate(enter, [0, 0.2], [0, 1], clamp) }}>
          <div style={{ ...labelStyle(t, 22), marginBottom: 18, marginLeft: 6, color: "#D9D9D9" }}>{label}</div>
          <div
            style={{
              width: 1180,
              minHeight: 560,
              background: "linear-gradient(180deg, #F6F1E6 0%, #EFE8DA 100%)",
              borderRadius: 6,
              boxShadow: "0 40px 90px rgba(0,0,0,0.6), 0 2px 0 rgba(255,255,255,0.5) inset",
              padding: "54px 70px 46px",
              position: "relative",
              fontFamily: t.fonts.ui,
              color: "#1d1d1d",
            }}
          >
            {/* cabecera */}
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 14, height: 54, background: t.accent, transform: "skewX(-12deg)" }} />
              <div style={{ fontWeight: 900, fontSize: 52, letterSpacing: "-0.01em" }}>{source}</div>
              {title && <div style={{ marginLeft: "auto", fontWeight: 600, fontSize: 26, color: "#6b665c", textAlign: "right", maxWidth: 560 }}>{title}</div>}
            </div>
            <div style={{ height: 2, background: "#1d1d1d", opacity: 0.85, margin: "26px 0 34px", transform: `scaleX(${ease(frame, 6, 18, 0, 1)})`, transformOrigin: "left" }} />
            {/* líneas tecleadas (el texto pendiente ocupa su sitio en transparente: sin saltos de maquetación) */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {parsed.map((segs, li) => {
                const typed = Math.max(0, Math.floor((frame - starts[li]) * CPF));
                let idx = 0;
                const lineEnd = starts[li] + Math.ceil(segs.reduce((a, s) => a + s.s.length, 0) / CPF);
                const sweep = li === highlightLine ? ease(frame, lineEnd + 2, lineEnd + 12, 0, 100) : 0;
                return (
                  <div key={li} style={{ fontSize: 40, fontWeight: 500, lineHeight: 1.38 }}>
                    {segs.map((sg, si) => {
                      const before = idx;
                      const vis = Math.max(0, Math.min(sg.s.length, typed - before));
                      idx += sg.s.length;
                      const caretHere = frame >= starts[li] && frame < lineEnd + 2 && typed >= before && (typed < before + sg.s.length || si === segs.length - 1);
                      const shown = sg.s.slice(0, vis);
                      const rest = sg.s.slice(vis);
                      return (
                        <span
                          key={si}
                          style={
                            sg.hl
                              ? {
                                  fontWeight: 800,
                                  backgroundImage: `linear-gradient(${hlColor}, ${hlColor})`,
                                  backgroundRepeat: "no-repeat",
                                  backgroundSize: `${sweep}% 62%`,
                                  backgroundPosition: "0 78%",
                                  padding: "0 4px",
                                  margin: "0 -4px",
                                  WebkitBoxDecorationBreak: "clone",
                                }
                              : undefined
                          }
                        >
                          {shown}
                          {caretHere && <span style={{ display: "inline-block", width: 3, height: 40, background: "#1d1d1d", marginRight: -3, verticalAlign: "-6px", opacity: Math.floor(frame / 4) % 2 ? 1 : 0.25 }} />}
                          <span style={{ color: "transparent" }}>{rest}</span>
                        </span>
                      );
                    })}
                  </div>
                );
              })}
            </div>
            {footer && <div style={{ position: "absolute", left: 70, bottom: 34, fontSize: 22, fontWeight: 600, color: "#8a8478", letterSpacing: "0.04em" }}>{footer}</div>}
          </div>
        </div>
      </AbsoluteFill>
      {highlightLine >= 0 && <KitSfx src="swipe" at={starts[highlightLine] + Math.ceil(parsed[highlightLine].reduce((a, s) => a + s.s.length, 0) / CPF) + 2} volume={0.3} />}
    </AbsoluteFill>
  );
};
