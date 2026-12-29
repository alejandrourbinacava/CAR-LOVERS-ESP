// ============================================================
// MOTION KIT — tema por vídeo (función pura, sin React).
// Una semilla por vídeo elige acento, par tipográfico y set de
// transiciones. Determinista: la misma semilla da siempre lo mismo.
// ============================================================
import type { KitAccent, KitFont, KitThemeInput, KitTransition } from "./types";

export const KIT_ACCENTS: Record<KitAccent, string> = {
  naranja: "#FF6A13",
  cian: "#22D3EE",
  lima: "#A3E635",
  rojo: "#FF3B3B",
  violeta: "#8B5CF6",
};
const ACCENT_ORDER: KitAccent[] = ["naranja", "cian", "lima", "rojo", "violeta"];
const FONT_ORDER: KitFont[] = ["barlow", "montserrat", "fira", "saira"];
const TRANSITION_SETS: KitTransition[][] = [
  ["whip", "punch"],
  ["glitch", "whip"],
  ["push", "punch"],
  ["whip", "glitch", "punch"],
];

export type KitTheme = {
  seed: string;
  accent: string;
  accentName: string;
  onAccent: string; // color de texto legible sobre el acento
  font: KitFont;
  transitions: KitTransition[];
  cuts: boolean;
  sfx: boolean;
  // colores con significado (fijos en todos los vídeos)
  good: string;
  warn: string;
  bad: string;
  // neutros
  bgA: string;
  bgB: string;
  panel: string;
  text: string;
  muted: string;
};

// FNV-1a 32 bits
export function hashSeed(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const c = [0, 2, 4].map((i) => parseInt(h.substring(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function resolveKitTheme(input?: KitThemeInput | null): KitTheme {
  const seed = (input && input.seed) || "car-lovers";
  const h = hashSeed(seed);
  let accentName: string = ACCENT_ORDER[h % ACCENT_ORDER.length];
  let accent = KIT_ACCENTS[accentName as KitAccent];
  if (input?.accent) {
    if (input.accent in KIT_ACCENTS) {
      accentName = input.accent;
      accent = KIT_ACCENTS[input.accent as KitAccent];
    } else if (/^#[0-9a-f]{6}$/i.test(input.accent)) {
      accentName = input.accent;
      accent = input.accent;
    }
  }
  const font = input?.font && FONT_ORDER.includes(input.font) ? input.font : FONT_ORDER[(h >>> 8) % FONT_ORDER.length];
  const transitions = input?.transitions && input.transitions.length ? input.transitions : TRANSITION_SETS[(h >>> 16) % TRANSITION_SETS.length];
  return {
    seed,
    accent,
    accentName,
    onAccent: luminance(accent) > 0.45 ? "#111111" : "#FFFFFF",
    font,
    transitions,
    cuts: input?.cuts !== false,
    sfx: input?.sfx !== false,
    good: "#22C55E",
    warn: "#F5C518",
    bad: "#EF4444",
    bgA: "#141414",
    bgB: "#1f1f1f",
    panel: "#232323",
    text: "#FFFFFF",
    muted: "#BDBDBD",
  };
}

export function kitHexA(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  return `rgba(${parseInt(h.substring(0, 2), 16)},${parseInt(h.substring(2, 4), 16)},${parseInt(h.substring(4, 6), 16)},${alpha})`;
}

export function normVerdict(v?: string): "buy" | "wait" | "avoid" {
  const s = (v || "").toLowerCase();
  if (s === "wait" || s === "esperar") return "wait";
  if (s === "avoid" || s === "evitar") return "avoid";
  return "buy";
}
