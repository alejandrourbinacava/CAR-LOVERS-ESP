// ============================================================
// KIT TRACK — pinta los overlays del motion kit que vienen del cfg
// (videoConfig.kit). Dos capas: `layer="over"` (impact, chip: encima
// del clip) y `layer="full"` (gráficos que tapan el clip).
// ============================================================
import React from "react";
import { Sequence } from "remotion";
import type { KitItem } from "./types";
import { KIT_FULLSCREEN } from "./types";
import { KitLayer } from "./KitLayer";
import { RankSlam } from "./RankSlam";
import { VsSpecs } from "./VsSpecs";
import { SourceDoc } from "./SourceDoc";
import { VerdictStamp } from "./VerdictStamp";
import { IntroGrid } from "./IntroGrid";
import { SummaryTable } from "./SummaryTable";
import { CommentPrompt } from "./CommentPrompt";
import { DeltaBars } from "./DeltaBars";
import { ImpactText } from "./ImpactText";
import { SpecSheet } from "./SpecSheet";
import { ParallaxCard } from "./ParallaxCard";
import { KitChip } from "./KitChip";

export const KitItemView: React.FC<{ item: KitItem }> = ({ item: o }) => {
  switch (o.kind) {
    case "rankslam":
      return <RankSlam rank={o.rank} name={o.name} sub={o.sub} label={o.label} />;
    case "vs":
      return <VsSpecs a={o.a} b={o.b} rows={o.rows} vsLabel={o.vsLabel} title={o.title} />;
    case "doc":
      return <SourceDoc source={o.source} title={o.title} lines={o.lines} footer={o.footer} label={o.label} />;
    case "verdict":
      return <VerdictStamp verdict={o.verdict} text={o.text} sub={o.sub} label={o.label} full={o.full} />;
    case "introgrid":
      return <IntroGrid title={o.title} kicker={o.kicker} items={o.items} />;
    case "summary":
      return <SummaryTable title={o.title} columns={o.columns} rows={o.rows} verdictLabels={o.verdictLabels} />;
    case "comment":
      return <CommentPrompt question={o.question} avatar={o.avatar} author={o.author} placeholder={o.placeholder} label={o.label} buttons={o.buttons} />;
    case "delta":
      return <DeltaBars title={o.title} a={o.a} b={o.b} prefix={o.prefix} suffix={o.suffix} delta={o.delta} goodIsUp={o.goodIsUp} source={o.source} locale={o.locale} />;
    case "impact":
      return <ImpactText text={o.text} color={o.color} />;
    case "spec":
      return <SpecSheet name={o.name} sub={o.sub} chips={o.chips} cut={o.cut} side={o.side} />;
    case "parallax":
      return <ParallaxCard name={o.name} sub={o.sub} cut={o.cut} bg={o.bg} bgStart={o.bgStart} bgIsImage={o.bgIsImage} />;
    case "chip":
      return <KitChip text={o.text} tone={o.tone} pos={o.pos} />;
    default:
      return null;
  }
};

export const isFullKit = (o: KitItem) => KIT_FULLSCREEN.includes(o.kind);

export const KitTrack: React.FC<{ items: KitItem[]; fps: number; layer: "over" | "full" }> = ({ items, fps, layer }) => {
  let fullIdx = 0;
  return (
    <>
      {items.map((o, i) => {
        const full = isFullKit(o);
        const idx = full ? fullIdx++ : 0;
        if ((layer === "full") !== full) return null;
        const from = Math.max(0, Math.round(o.fromSeconds * fps));
        const dur = Math.max(1, Math.round(o.durationInSeconds * fps));
        return (
          <Sequence key={`k${i}`} from={from} durationInFrames={dur} name={`kit:${o.kind}`}>
            {full ? (
              <KitLayer index={idx}>
                <KitItemView item={o} />
              </KitLayer>
            ) : (
              <KitItemView item={o} />
            )}
          </Sequence>
        );
      })}
    </>
  );
};
