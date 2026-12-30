// ============================================================
// MOTION KIT — VideoTheme: contexto React con el tema del vídeo.
// Las fuentes del kit se cargan SOLO cuando un componente del kit
// se usa (los vídeos antiguos no descargan nada nuevo).
// ============================================================
import React, { createContext, useContext, useMemo } from "react";
import { loadFont as loadBarlowC } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadFiraXC } from "@remotion/google-fonts/FiraSansExtraCondensed";
import { loadFont as loadSairaC } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import type { KitFont, KitThemeInput } from "./types";
import { resolveKitTheme, KitTheme } from "./themeCore";

export type KitFonts = {
  head: string; // titulares: palo seco extra-negrita, cursiva, condensada
  headWeight: number;
  headScale: number; // corrección de anchura (Montserrat es ancha)
  headTracking: number; // letter-spacing en em
  ui: string; // etiquetas, documentos, tablas
};

const SUBSETS = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const cache: Partial<Record<KitFont | "ui", string>> = {};

function uiFont(): string {
  if (!cache.ui) cache.ui = loadInter("normal", { weights: ["500", "600", "700", "800", "900"], ...SUBSETS }).fontFamily;
  return cache.ui;
}

function headFont(f: KitFont): string {
  if (cache[f]) return cache[f]!;
  let fam: string;
  if (f === "barlow") fam = loadBarlowC("italic", { weights: ["700", "800", "900"], ...SUBSETS }).fontFamily;
  else if (f === "montserrat") fam = loadMontserrat("italic", { weights: ["800", "900"], ...SUBSETS }).fontFamily;
  else if (f === "fira") fam = loadFiraXC("italic", { weights: ["700", "800", "900"], ...SUBSETS }).fontFamily;
  else fam = loadSairaC("normal", { weights: ["700", "800", "900"], ...SUBSETS }).fontFamily; // cursiva sintética
  cache[f] = fam;
  return fam;
}

export function kitFonts(f: KitFont): KitFonts {
  const head = headFont(f);
  const ui = uiFont();
  if (f === "montserrat") return { head, headWeight: 900, headScale: 0.8, headTracking: -0.02, ui };
  if (f === "fira") return { head, headWeight: 800, headScale: 1, headTracking: -0.005, ui };
  if (f === "saira") return { head, headWeight: 800, headScale: 0.97, headTracking: -0.01, ui };
  return { head, headWeight: 800, headScale: 1.02, headTracking: 0, ui };
}

export type KitCtx = KitTheme & { fonts: KitFonts };

const Ctx = createContext<KitThemeInput | null>(null);

export const VideoThemeProvider: React.FC<{ theme?: KitThemeInput | null; children: React.ReactNode }> = ({ theme, children }) => (
  <Ctx.Provider value={theme ?? null}>{children}</Ctx.Provider>
);

export function useKitTheme(): KitCtx {
  const input = useContext(Ctx);
  const key = JSON.stringify(input);
  return useMemo(() => {
    const t = resolveKitTheme(input);
    return { ...t, fonts: kitFonts(t.font) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

// Estilo de titular (cursiva extra-negrita condensada) a un tamaño dado.
export function headStyle(t: KitCtx, size: number): React.CSSProperties {
  return {
    fontFamily: t.fonts.head,
    fontWeight: t.fonts.headWeight,
    fontStyle: "italic",
    fontSize: Math.round(size * t.fonts.headScale),
    lineHeight: 0.95,
    letterSpacing: `${t.fonts.headTracking}em`,
    textTransform: "uppercase",
  };
}

// Etiqueta pequeña en mayúsculas con mucho espaciado ("P U E S T O").
export function labelStyle(t: KitCtx, size = 24, color?: string): React.CSSProperties {
  return {
    fontFamily: t.fonts.ui,
    fontWeight: 700,
    fontSize: size,
    letterSpacing: "0.42em",
    textTransform: "uppercase",
    color: color ?? t.muted,
    whiteSpace: "nowrap",
  };
}
