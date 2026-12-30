// ============================================================
// SUMMARY TABLE — tabla resumen final: filas cada 5 fotogramas con
// nº, (recorte), modelo, dato 1, dato 2 y píldora de veredicto.
// Cabeceras y textos de veredicto son props (doblajes).
// ============================================================
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { useKitTheme, headStyle, labelStyle } from "./VideoTheme";
import { PlainBG, ease, BlockTitle, fitSize } from "./primitives";
import type { SummaryRow } from "./types";
import { kitHexA, normVerdict } from "./themeCore";
import { VERDICT_LABELS_ES } from "./VerdictStamp";

export const SummaryTable: React.FC<{
  title?: string;
  columns?: string[]; // [nº, modelo, dato 1, dato 2, veredicto]
  rows: SummaryRow[];
  verdictLabels?: Partial<Record<"buy" | "wait" | "avoid", string>>;
}> = ({ title = "RESUMEN", columns = ["Nº", "MODELO", "", "", "VEREDICTO"], rows, verdictLabels }) => {
  const t = useKitTheme();
  const frame = useCurrentFrame();
  const list = rows.slice(0, 10);
  const hasCut = list.some((r) => r.cut);
  const hasA = list.some((r) => r.a);
  const hasB = list.some((r) => r.b);
  const hasV = list.some((r) => r.verdict);
  const areaH = 720;
  const rowH = Math.min(112, Math.floor((areaH - 50) / list.length) - 8);
  // columnas de datos: más anchas si algún texto es largo (nunca pisan el sello)
  const colW = (k: "a" | "b") => Math.min(620, Math.max(300, 40 + Math.max(...list.map((r) => String(r[k] ?? "").length)) * Math.min(32, rowH * 0.38) * 0.56));
  const wA = colW("a");
  const wB = hasA && wA > 420 ? Math.min(420, colW("b")) : colW("b");
  const nameW = 1644 - 110 - (hasCut ? 150 : 0) - (hasA ? wA : 0) - (hasB ? wB : 0) - (hasV ? 250 : 0) - 24;
  const nameSize = Math.min(46, rowH * 0.52);
  const grid = ["110px", hasCut ? "150px" : null, "1fr", hasA ? `${wA}px` : null, hasB ? `${wB}px` : null, hasV ? "250px" : null].filter(Boolean).join(" ");
  const labels = { ...VERDICT_LABELS_ES, ...(verdictLabels || {}) };

  const headerCells = [columns[0], hasCut ? "" : null, columns[1], hasA ? columns[2] : null, hasB ? columns[3] : null, hasV ? columns[4] : null].filter((x) => x !== null) as string[];

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <PlainBG />
      <div style={{ position: "absolute", top: 64, left: 110 }}>
        <BlockTitle text={title} size={70} />
      </div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 200 }}>
        <div style={{ display: "grid", gridTemplateColumns: grid, alignItems: "center", padding: "0 26px", height: 44, opacity: ease(frame, 4, 12, 0, 1) }}>
          {headerCells.map((h, i) => (
            <div key={i} style={{ ...labelStyle(t, 18), letterSpacing: "0.3em", textAlign: i >= headerCells.length - (hasV ? 1 : 0) && hasV ? "center" : "left" }}>{h}</div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {list.map((r, i) => {
            const at = 8 + i * 5;
            const p = ease(frame, at, at + 9, 0, 1);
            const v = r.verdict ? normVerdict(r.verdict) : null;
            const vc = v === "buy" ? t.good : v === "wait" ? t.warn : t.bad;
            return (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: grid,
                  alignItems: "center",
                  height: rowH,
                  padding: "0 26px",
                  borderRadius: 8,
                  background: i % 2 === 0 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)",
                  borderLeft: `4px solid ${kitHexA(t.accent, 0.9)}`,
                  opacity: p,
                  transform: `translateX(${(1 - p) * -70}px)`,
                  clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
                }}
              >
                <div style={{ ...headStyle(t, fitSize(String(r.rank ?? i + 1), 88, Math.min(58, rowH * 0.66), 24)), color: t.accent }}>{r.rank ?? i + 1}</div>
                {hasCut && <div style={{ height: rowH - 10, display: "flex", alignItems: "center" }}>{r.cut && <Img src={staticFile(r.cut)} style={{ maxWidth: 130, maxHeight: rowH - 14, objectFit: "contain" }} />}</div>}
                <div style={{ ...headStyle(t, fitSize(r.name, nameW, nameSize, 22, 0.47)), color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: 20 }}>{r.name}</div>
                {hasA && <div style={{ fontFamily: t.fonts.ui, fontWeight: 700, fontSize: fitSize(String(r.a ?? ""), wA - 24, Math.min(32, rowH * 0.38), 16, 0.56), color: "#E9E9E9", whiteSpace: "nowrap" }}>{r.a}</div>}
                {hasB && <div style={{ fontFamily: t.fonts.ui, fontWeight: 600, fontSize: fitSize(String(r.b ?? ""), wB - 24, Math.min(30, rowH * 0.36), 16, 0.56), color: t.muted, whiteSpace: "nowrap" }}>{r.b}</div>}
                {hasV && (
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    {v && (
                      <div
                        style={{
                          fontFamily: t.fonts.ui,
                          fontWeight: 800,
                          fontSize: Math.min(22, rowH * 0.3),
                          letterSpacing: "0.14em",
                          color: vc,
                          border: `2px solid ${vc}`,
                          background: kitHexA(vc, 0.14),
                          borderRadius: 999,
                          padding: "7px 20px 7px 22px",
                          transform: `scale(${ease(frame, at + 6, at + 11, 1.25, 1)})`,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {labels[v]}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
