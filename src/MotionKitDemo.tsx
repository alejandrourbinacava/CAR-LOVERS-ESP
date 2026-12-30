// ============================================================
// MOTION KIT DEMO — escaparate de todos los componentes nuevos con
// datos de EJEMPLO (solo Studio / stills; no es un vídeo del canal).
// Cambia `seed` en las props para ver otro acento/tipografía/transiciones.
// ============================================================
import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { VideoThemeProvider } from "./kit/VideoTheme";
import { KitLayer } from "./kit/KitLayer";
import { RankSlam } from "./kit/RankSlam";
import { VsSpecs } from "./kit/VsSpecs";
import { SourceDoc } from "./kit/SourceDoc";
import { VerdictStamp } from "./kit/VerdictStamp";
import { IntroGrid } from "./kit/IntroGrid";
import { SummaryTable } from "./kit/SummaryTable";
import { CommentPrompt } from "./kit/CommentPrompt";
import { DeltaBars } from "./kit/DeltaBars";
import { ImpactText } from "./kit/ImpactText";
import { ParallaxCard } from "./kit/ParallaxCard";
import { KitChip } from "./kit/KitChip";
import { ModelCard } from "./aw/ModelCard";
import { WhipPan, PunchZoom } from "./aw/CutFX";
import type { KitThemeInput } from "./kit/types";

const CUT = (k: string) => `assets/cut/img-en-${k}.png`;
const CLIP_A = "assets/shots-ennoturbo/shot-03c757638f.mp4";
const CLIP_B = "assets/shots-ennoturbo/shot-48f941a555.mp4";

// [inicio, duración] en fotogramas de cada bloque
export const DEMO_TIMELINE = {
  intro: [0, 105],
  impact: [105, 90],
  rank: [195, 75],
  chips: [270, 105],
  spec: [375, 135],
  vs: [510, 165],
  doc: [675, 135],
  delta: [810, 120],
  parallax: [930, 135],
  verdict: [1065, 66],
  summary: [1131, 180],
  comment: [1311, 120],
} as const;
export const DEMO_FRAMES = 1431;

const Clip: React.FC<{ src: string }> = ({ src }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile(src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </AbsoluteFill>
);

const S: React.FC<{ k: keyof typeof DEMO_TIMELINE; children: React.ReactNode }> = ({ k, children }) => (
  <Sequence from={DEMO_TIMELINE[k][0]} durationInFrames={DEMO_TIMELINE[k][1]} name={k}>
    {children}
  </Sequence>
);

export const MotionKitDemo: React.FC<{ seed?: string; theme?: KitThemeInput }> = ({ seed = "car-lovers-kit-demo", theme }) => (
  <VideoThemeProvider theme={theme ?? { seed, accent: "naranja", font: "barlow", transitions: ["whip", "punch", "glitch"] }}>
    <AbsoluteFill style={{ background: "#000" }}>
      <S k="intro">
        <KitLayer index={1}>
          <IntroGrid
            kicker="RANKING 2026"
            title="Los 10 SUV que *más se venden*"
            items={[
              { rank: "10", name: "Kia Sportage", cut: CUT("ennoturbo-sportage") },
              { rank: "9", name: "Mazda CX-5", cut: CUT("ennoturbo-cx5") },
              { rank: "8", name: "Mazda CX-50", cut: CUT("ennoturbo-cx50") },
              { rank: "7", name: "Honda Passport", cut: CUT("ennoturbo-passport") },
              { rank: "6", name: "Honda Pilot", cut: CUT("ennoturbo-pilot") },
              { rank: "5", name: "Nissan Pathfinder", cut: CUT("ennoturbo-pathfinder") },
              { rank: "4", name: "Grand Cherokee", cut: CUT("ennoturbo-grandcherokee") },
              { rank: "3", name: "Dodge Durango", cut: CUT("ennoturbo-durango") },
              { rank: "2", name: "Chevrolet Tahoe", cut: CUT("ennoturbo-tahoe") },
              { rank: "1", name: "Honda CR-V", cut: CUT("enseniors-crv") },
            ]}
          />
        </KitLayer>
      </S>

      <S k="impact">
        <WhipPan dir={1} frames={5} distance={140}>
          <PunchZoom at={20} frames={3} to={1.06}>
            <Clip src={CLIP_A} />
          </PunchZoom>
        </WhipPan>
        <ImpactText text="Más vendido ≠ mejor compra" />
      </S>

      <S k="rank">
        <KitLayer index={2}>
          <RankSlam rank="7" name="Honda Passport" sub="3.5 V6 · CAMBIO AUTOMÁTICO 10V" />
        </KitLayer>
      </S>

      <S k="chips">
        <WhipPan dir={-1} frames={4} distance={120}>
          <Clip src={CLIP_B} />
        </WhipPan>
        <Sequence from={6} durationInFrames={95} layout="none">
          <KitChip text="Sin turbo" tone="good" pos="bottom" />
        </Sequence>
        <Sequence from={20} durationInFrames={80} layout="none">
          <KitChip text="Ojo con el consumo" tone="warn" pos="topleft" />
        </Sequence>
      </S>

      <S k="spec">
        <KitLayer index={0}>
          <ModelCard
            mode="spec"
            side="left"
            name="Mazda CX-5"
            sub="2.5 SKYACTIV-G · 2026"
            cut={CUT("ennoturbo-cx5")}
            lines={["+ Motor atmosférico", "+ Cambio de convertidor", "! Consumo 8,1 l/100 km", "- Maletero justo"]}
          />
        </KitLayer>
      </S>

      <S k="vs">
        <KitLayer index={1}>
          <VsSpecs
            title="COMPARATIVA"
            a={{ name: "Mazda CX-5", cut: CUT("ennoturbo-cx5") }}
            b={{ name: "Kia Sportage", cut: CUT("ennoturbo-sportage") }}
            flipB
            rows={[
              { label: "Precio", a: "29.990 €", b: "28.990 €", win: "b" },
              { label: "Potencia", a: "187 CV", b: "187 CV", win: null },
              { label: "Consumo", a: "8,1 l", b: "7,4 l", win: "b" },
              { label: "Garantía", a: "3 años", b: "7 años", win: "b" },
            ]}
          />
        </KitLayer>
      </S>

      <S k="doc">
        <KitLayer index={2}>
          <SourceDoc
            source="OCU"
            title="Encuesta de fiabilidad · ejemplo"
            lines={["Tasa de averías en los primeros 5 años:", "el modelo obtiene [[96 puntos sobre 100]],", "por encima de la media de su segmento."]}
            footer="Datos de ejemplo · demo del kit"
          />
        </KitLayer>
      </S>

      <S k="delta">
        <KitLayer index={0}>
          <DeltaBars title="Matriculaciones" a={{ label: "2025", value: 11240 }} b={{ label: "2026", value: 22710 }} source="Fuente de ejemplo · demo" />
        </KitLayer>
      </S>

      <S k="parallax">
        <KitLayer index={1}>
          <ParallaxCard name="Chevrolet Tahoe" sub="5.3 V8 · 355 CV" cut={CUT("ennoturbo-tahoe")} bg={CLIP_A} />
        </KitLayer>
      </S>

      <S k="verdict">
        <KitLayer index={2} exit={false}>
          <VerdictStamp verdict="wait" sub="Espera a la versión 2027 o mira el CX-50" />
        </KitLayer>
      </S>

      <S k="summary">
        <KitLayer index={0}>
          <SummaryTable
            title="Resumen"
            columns={["Nº", "MODELO", "PRECIO", "CONSUMO", "VEREDICTO"]}
            rows={[
              { rank: "5", name: "Nissan Pathfinder", cut: CUT("ennoturbo-pathfinder"), a: "39.990 €", b: "9,8 l", verdict: "wait" },
              { rank: "4", name: "Jeep Grand Cherokee", cut: CUT("ennoturbo-grandcherokee"), a: "41.515 €", b: "10,7 l", verdict: "avoid" },
              { rank: "3", name: "Honda Passport", cut: CUT("ennoturbo-passport"), a: "45.195 €", b: "11,2 l", verdict: "wait" },
              { rank: "2", name: "Kia Sportage", cut: CUT("ennoturbo-sportage"), a: "28.990 €", b: "7,4 l", verdict: "buy" },
              { rank: "1", name: "Mazda CX-5", cut: CUT("ennoturbo-cx5"), a: "29.990 €", b: "8,1 l", verdict: "buy" },
            ]}
          />
        </KitLayer>
      </S>

      <S k="comment">
        <KitLayer index={1}>
          <CommentPrompt question="¿Cuál tienes tú? ¿En qué puesto lo habrías puesto?" />
        </KitLayer>
      </S>
    </AbsoluteFill>
  </VideoThemeProvider>
);
