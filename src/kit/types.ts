// ============================================================
// MOTION KIT — tipos compartidos (config generada + componentes)
// Todo es opcional: si el cfg de un vídeo no trae `theme` ni
// overlays del kit, el vídeo se monta exactamente igual que antes.
// ============================================================

export type KitAccent = "naranja" | "cian" | "lima" | "rojo" | "violeta";
export type KitFont = "barlow" | "montserrat" | "fira" | "saira";
export type KitTransition = "whip" | "punch" | "glitch" | "push";

// Lo que se escribe en el cfg (`const THEME = {...}`): solo `seed` es necesario.
export type KitThemeInput = {
  seed?: string; // semilla por vídeo -> acento, tipografía y set de transiciones
  accent?: KitAccent | string; // fuerza el acento (nombre de la paleta o #hex)
  font?: KitFont; // fuerza el par tipográfico
  transitions?: KitTransition[]; // fuerza el set de transiciones
  cuts?: boolean; // barridos entre clips del b-roll (por defecto true si FX)
  sfx?: boolean; // sonidos del kit (impacto en puesto/veredicto/cifra); por defecto true
};

export type Verdict = "buy" | "wait" | "avoid" | "comprar" | "esperar" | "evitar";
export type Tone = "good" | "warn" | "bad" | "info";

export type VsSide = { name: string; cut?: string };
export type VsRow = { label: string; a: string; b: string; win?: "a" | "b" | null };
export type GridItem = { name: string; cut?: string; rank?: string };
export type SummaryRow = { rank?: string; name: string; cut?: string; a?: string; b?: string; verdict?: Verdict };
export type DeltaPoint = { label: string; value: number };

type Base = { fromSeconds: number; durationInSeconds: number };

export type KitItem = Base &
  (
    | { kind: "rankslam"; rank: string; name: string; sub?: string; label?: string }
    | { kind: "vs"; a: VsSide; b: VsSide; rows: VsRow[]; vsLabel?: string; title?: string }
    | { kind: "doc"; source: string; title?: string; lines: string[]; footer?: string; label?: string }
    | { kind: "verdict"; verdict: Verdict; text?: string; sub?: string; label?: string; full?: boolean }
    | { kind: "introgrid"; title: string; kicker?: string; items: GridItem[] }
    | {
        kind: "summary";
        title?: string;
        columns?: string[];
        rows: SummaryRow[];
        verdictLabels?: Partial<Record<"buy" | "wait" | "avoid", string>>;
      }
    | {
        kind: "comment";
        question: string;
        avatar?: string;
        author?: string;
        placeholder?: string;
        label?: string;
        buttons?: [string, string];
      }
    | {
        kind: "delta";
        title: string;
        a: DeltaPoint;
        b: DeltaPoint;
        prefix?: string;
        suffix?: string;
        delta?: string;
        goodIsUp?: boolean;
        source?: string;
        locale?: string;
      }
    | { kind: "impact"; text: string; color?: string }
    | { kind: "spec"; name: string; sub?: string; chips: string[]; cut?: string; side?: "left" | "right" }
    | { kind: "parallax"; name: string; sub?: string; cut: string; bg: string; bgStart?: number; bgIsImage?: boolean }
    | { kind: "chip"; text: string; tone?: Tone; pos?: "bottom" | "topleft" }
  );

export type KitKind = KitItem["kind"];

// Tipos que tapan el clip (capa propia sobre fondo grafito). impact y chip van ENCIMA del clip.
export const KIT_FULLSCREEN: KitKind[] = ["rankslam", "vs", "doc", "verdict", "introgrid", "summary", "comment", "delta", "spec", "parallax"];
