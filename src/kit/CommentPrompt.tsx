// ============================================================
// COMMENT PROMPT — maqueta genérica de caja de comentario (modo
// oscuro, sin logos de terceros): avatar "CL", "Añade un comentario…"
// y la pregunta que se escribe sola. Al final el botón se activa.
// ============================================================
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { useKitTheme, labelStyle } from "./VideoTheme";
import { PlainBG, ease, clamp, KitSfx } from "./primitives";
import { kitHexA } from "./themeCore";

export const CommentPrompt: React.FC<{
  question: string;
  avatar?: string;
  author?: string;
  placeholder?: string;
  label?: string;
  buttons?: [string, string];
}> = ({ question, avatar = "CL", author = "@carlovers", placeholder = "Añade un comentario…", label = "TU TURNO", buttons = ["Cancelar", "Comentar"] }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 140 } });
  const TYPE_AT = 16;
  const cpf = Math.max(1.4, question.length / Math.max(20, durationInFrames * 0.5 - TYPE_AT));
  const typed = Math.max(0, Math.floor((frame - TYPE_AT) * cpf));
  const shown = question.slice(0, typed);
  const done = typed >= question.length;
  const doneAt = TYPE_AT + Math.ceil(question.length / cpf);
  const focus = ease(frame, TYPE_AT - 6, TYPE_AT, 0, 1);
  const btn = ease(frame, doneAt + 2, doneAt + 8, 0, 1);
  const press = frame >= doneAt + 14 && frame < doneAt + 18 ? 0.94 : 1;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PlainBG />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 40 }}>
        <div style={{ transform: `translateY(${interpolate(enter, [0, 1], [120, 0])}px) scale(${interpolate(enter, [0, 1], [0.94, 1])})`, opacity: interpolate(enter, [0, 0.2], [0, 1], clamp) }}>
          <div style={{ ...labelStyle(t, 24, "#DADADA"), marginBottom: 26, marginLeft: 4 }}>{label}</div>
          <div
            style={{
              width: 1360,
              background: "#0F0F0F",
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,0.09)",
              boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
              padding: "44px 50px 34px",
              fontFamily: t.fonts.ui,
            }}
          >
            <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 92,
                  height: 92,
                  flex: "0 0 92px",
                  borderRadius: "50%",
                  background: t.accent,
                  color: t.onAccent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: 38,
                  letterSpacing: "0.02em",
                }}
              >
                {avatar}
              </div>
              <div style={{ flex: 1, paddingTop: 6 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#AAAAAA", marginBottom: 12 }}>{author}</div>
                <div style={{ position: "relative", minHeight: 60, fontSize: 44, fontWeight: 500, lineHeight: 1.3, color: "#F1F1F1" }}>
                  {typed === 0 && <span style={{ color: "#8C8C8C" }}>{placeholder}</span>}
                  {shown}
                  {!done && frame >= TYPE_AT - 6 && <span style={{ display: "inline-block", width: 3, height: 46, background: "#F1F1F1", verticalAlign: "-8px", marginLeft: 2, opacity: Math.floor(frame / 5) % 2 ? 1 : 0.15 }} />}
                </div>
                {/* subrayado del campo (se ilumina al escribir) */}
                <div style={{ position: "relative", height: 2, background: "rgba(255,255,255,0.22)", marginTop: 14 }}>
                  <div style={{ position: "absolute", inset: 0, background: "#F1F1F1", transform: `scaleX(${focus})` }} />
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", gap: 18, marginTop: 24 }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: "#E6E6E6", padding: "14px 28px", borderRadius: 999 }}>{buttons[0]}</div>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 800,
                      padding: "14px 34px",
                      borderRadius: 999,
                      background: btn > 0 ? t.accent : "rgba(255,255,255,0.08)",
                      color: btn > 0 ? t.onAccent : "#7A7A7A",
                      transform: `scale(${press})`,
                      boxShadow: btn > 0 ? `0 0 ${24 * btn}px ${kitHexA(t.accent, 0.5)}` : undefined,
                    }}
                  >
                    {buttons[1]}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
      <KitSfx src="tick" at={doneAt + 14} volume={0.4} />
    </AbsoluteFill>
  );
};
