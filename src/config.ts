// GENERADO por scripts/build-video.mjs — no editar a mano.
import type { KitItem, KitThemeInput } from "./kit/types";
export const FPS = 30;

export type Shot = {
  clipSrc: string;
  durationInSeconds: number;
  startFromSeconds?: number;
  kenBurns?: "in" | "out" | "none";
  framed?: boolean;
  isImage?: boolean;
  sfx?: boolean;
};

export type Overlay =
  | { kind: "caption"; text: string; fromSeconds: number; durationInSeconds: number }
  | { kind: "stat"; value: string; sub: string; fromSeconds: number; durationInSeconds: number }
  | { kind: "hook"; text: string; fromSeconds: number; durationInSeconds: number }
  | { kind: "quote"; text: string; source: string; fromSeconds: number; durationInSeconds: number };

export type Pin =
  | { kind: "image"; src: string; label?: string; fromSeconds: number; durationInSeconds: number }
  | { kind: "duo"; srcA: string; srcB: string; labelA: string; labelB: string; fromSeconds: number; durationInSeconds: number };

export type Tag = { code: string; name: string; verdict: "yes" | "no"; fromSeconds: number; durationInSeconds: number };
export type Chapter = { label: string; fromSeconds: number; rank?: string };
export type Badge = { rank: string; label: string; fromSeconds: number; durationInSeconds: number };
export type Card = { name: string; lines: string[]; cut?: string; side?: "left" | "right"; mode?: "default" | "spec"; sub?: string; fromSeconds: number; durationInSeconds: number };

export type VideoConfig = {
  width: number; height: number; fps: number;
  narrationSrc?: string; musicSrc?: string; totalDurationInSeconds: number;
  shots: Shot[]; overlays: Overlay[]; pins: Pin[]; tags?: Tag[]; chapters?: Chapter[];
  fx?: boolean; cards?: Card[]; lang?: "es" | "en"; badges?: Badge[]; accent?: string;
  kit?: KitItem[]; theme?: KitThemeInput;
};

// Tipos antiguos (compatibilidad; sin uso)
export type DataGraphic =
  | { kind: "percent"; value: number; label: string }
  | { kind: "counter"; value: number; label: string; prefix?: string; suffix?: string }
  | { kind: "bars"; label: string; items: { name: string; value: number }[] };
export type Scene = {
  id: string; durationInSeconds: number; type: "clip" | "data";
  clipSrc?: string; caption?: string;
  colorGrade?: "teal-orange" | "desaturated-cold" | "warm-neutral" | "none";
  kenBurns?: "in" | "out" | "in-out" | "none";
  data?: DataGraphic;
  transitionIn?: "slide-glitch" | "whoosh" | "shutter" | "none";
};

export const videoConfig: VideoConfig = {
  width: 1920,
  height: 1080,
  fps: FPS,
  narrationSrc: "assets/audio/narration.mp3",
  musicSrc: "assets/audio/musica-fondo.mp3",
  totalDurationInSeconds: 795.64,
  shots: [
  { clipSrc: "assets/shots-arona/shot-7cdec71ac2.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-d6f5cf25ff.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-81ae97e1b1.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-148f4f120c.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-e96fab7e69.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-2d5c0bc102.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-a022d61890.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-99456d0d6b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-0a44adac5b.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-438bd39059.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-f26fdb140f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-d8240f9e49.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-aabb2f262a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-a38c84978c.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-efdec2478b.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-e52b2ce350.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-arona/shot-de301775cc.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-9fabbb246c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-51f6ea1e7d.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-954dd5b4e3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-fed88c3172.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-2fc40be853.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-79ff9a6ba1.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-88a05d92df.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-2177bea843.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4b8976dd33.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3a42295f8e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-b9059542c3.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-cedeefb87a.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-161eed9b2c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-cf5585a04d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-b114fb0bb5.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-8640e1e03b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-9d68df5547.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a660489a0a.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-d18b86bab8.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-c6257498dc.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3be8705f2f.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-88b307b132.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-12c59caa33.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-682150b142.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4008c90841.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6b007628bb.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-f93b8a9e4a.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-e95a38cd4b.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-7ce8e7314a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-8c52b2f00e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-396ce1e5d3.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-98ff8f1005.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-155cde4bb9.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-eecc168938.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-83124d8d95.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-970e756f76.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-af6a744162.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-e454f00256.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6bbd1ae281.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-0ae0eafef9.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-1acc06a295.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-85dd9cc487.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-80fb072644.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-9920e1f821.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6239324310.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-b40ce2a553.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-fc00bc6f03.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-dd173f0405.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-843f10761d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-23ae32a595.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-2b21dcc67b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-00826b3ee2.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-19693646c2.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-08ee06b250.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-94cf6b774b.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-771d70c7d2.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-fc1914dd3b.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-fa544c373b.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-5ac22ca583.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a9cc891a2b.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-ade91939d6.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-b075accdd8.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3d07a2d86d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-da71ca24a8.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-339899ea9f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-cdf3ba7f5e.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-542949a103.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-ee8b36bf7f.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4f3a74309e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-28fbc5d3d4.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a2d21c5b6a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-0bb294e657.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-936f87c562.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-ff7f65717f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-98fca1286e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-70548c4f75.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-06f73a3e9f.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4abd6bb34e.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-5e321137d5.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-ac57ae1998.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-e729156e5d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-90467ca5c8.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a079bccaa7.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3846b19670.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-69bc3ab4a9.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-94a73065c1.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3910a35f80.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-f8a1312f2a.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-cbb43cbb8c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6a3cd1ed8f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-fce9a2cf40.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4b14bda7af.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-859563675a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3cdff89aaf.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-1d1d43fc31.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-c171d0dfca.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-393ace89ef.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-698ad6c404.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-8de811470d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-05a6033f83.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-8b5176140e.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-517e952c88.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3d31172387.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-0422633611.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6a29404f9f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-575d99095a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4671823c21.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a82b6e5a46.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-b24190aa29.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-f6739d2b9b.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a5f74eee40.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a7b5263476.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-0753a32e44.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-e1179f7868.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4081a61b49.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-61ab4ff046.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-fe29303203.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-f4a3f1365f.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-7a42848d71.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-aba57669c5.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-d23cf4e4e4.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-8e22247a0b.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-63c6f29a1e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-1dbfa9f1f4.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-5c046c6a29.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-17465a0f59.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6f04ffe6c4.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-9e05fb00d1.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-216761f6ee.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-76b2fd6192.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-f8cbf8323f.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-f2083b0cb7.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-ec6e8191fa.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a522e5c6fc.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-dd0384e8ae.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-06d85f49c7.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-00136e308d.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-28c8549b90.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-179c42bcc8.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-b2ef608cc9.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a8916c1fcc.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-816f6f51e4.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-de2261b452.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-da4df7bab6.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-32817a8f1f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-1d2181da91.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4ed65f7ba8.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-41ecbb7608.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-0cda7ceba4.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-0dabd45be0.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-d400191bb5.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-79e4a2ea6e.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-877d816761.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a31bd8fd5a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-d012cef5ce.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-049e233e7c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-582126855a.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-616fa39428.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-4433966e7a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-847d054798.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-85072ce7d8.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-d4023229b3.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-ef61268df3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-d6f1b15938.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6c3f9bf37c.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-22837c9da8.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-6fe96fe14f.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a4e80dfd57.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-17fca04c6c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-cf216b01c8.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-0888e99645.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-62124393b0.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-75420576f5.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a0993a4fb6.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-eb985c3937.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-19a51c9678.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-7df2b7bb97.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-2ca3db2e08.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-de3360852a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-3072fb5d13.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-dac70a69a0.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-c21bb8a5b1.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-e1592fe59f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-e98fd69292.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-arona/shot-a5aabefa61.mp4", durationInSeconds: 1.64, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false }
  ],
  overlays: [
  { kind: "caption", text: "VENDER MUCHO ≠ SER BUENO", fromSeconds: 16.8, durationInSeconds: 2.5 },
  { kind: "stat", value: "127", sub: "UNIDADES EN UN AÑO · UN ARONA CON ETIQUETA ECO", fromSeconds: 45.01, durationInSeconds: 2.8 },
  { kind: "caption", text: "MANDA EL PLAN DE TU COCHE, POR BASTIDOR", fromSeconds: 162.54, durationInSeconds: 2.5 },
  { kind: "caption", text: "1 · NIVEL EN FRÍO · 2 · VEINTE MINUTOS · 3 · LINTERNA", fromSeconds: 201.94, durationInSeconds: 2.5 },
  { kind: "stat", value: "150 CV", sub: "1.5 TSI · 4 CILINDROS · 250 NM", fromSeconds: 228.19, durationInSeconds: 2.8 },
  { kind: "caption", text: "NO ERA UNA ROTURA: ERA LA PROGRAMACIÓN", fromSeconds: 250.33, durationInSeconds: 2.5 },
  { kind: "caption", text: "JUSTIFICANTE DE LA ACTUALIZACIÓN + PRUEBA EN FRÍO", fromSeconds: 263.42, durationInSeconds: 2.5 },
  { kind: "caption", text: "TIRONES · VIBRACIÓN EN 1.ª Y MARCHA ATRÁS · LLAVE INGLESA", fromSeconds: 299.02, durationInSeconds: 2.5 },
  { kind: "stat", value: "120-180.000 km", sub: "DESGASTE DE EMBRAGUES DQ200 · GUÍA FRANCESA ESPECIALIZADA", fromSeconds: 308.04, durationInSeconds: 2.8 },
  { kind: "stat", value: "127", sub: "UNIDADES EN 2022… Y FUE EL COCHE DE GNC MÁS VENDIDO DE ESPAÑA", fromSeconds: 404.16, durationInSeconds: 2.8 },
  { kind: "caption", text: "MÓVIL + NAVEGADOR + MARCHA ATRÁS · 20 MINUTOS", fromSeconds: 510.41, durationInSeconds: 2.5 },
  { kind: "stat", value: "≈ 2.100 €", sub: "REVISIONES + CORREA Y BOMBA HASTA 120.000 KM · CARWOW, PRECIOS DE 2021", fromSeconds: 596.89, durationInSeconds: 2.8 },
  { kind: "stat", value: "84 / 100", sub: "FIABILIDAD DE SEAT · OCU 2026", fromSeconds: 626.46, durationInSeconds: 2.8 },
  { kind: "hook", text: "SUSCRÍBETE\nCAR LOVERS ESPAÑOL", fromSeconds: 790.75, durationInSeconds: 2.6 }
  ],
  pins: [

  ],
  tags: [{"code":"1.6 TDI · 95 / 115 CV","name":"Hasta finales de 2020 · solo usado","verdict":"yes","fromSeconds":368.05,"durationInSeconds":17.13},{"code":"1.0 TGI · GAS NATURAL","name":"Fuera de catálogo desde 2023","verdict":"no","fromSeconds":411.1,"durationInSeconds":6.68}],
  chapters: [{"label":"149 coches","fromSeconds":0.75},{"label":"La ficha","fromSeconds":59.06},{"label":"Motor 1.0 TSI","fromSeconds":100.58},{"label":"Bomba de agua","fromSeconds":169.56},{"label":"Motor 1.5 TSI","fromSeconds":222.97},{"label":"La caja DSG","fromSeconds":274.76},{"label":"Diésel y gas","fromSeconds":360.82},{"label":"Frenos y rótulas","fromSeconds":417.98},{"label":"La pantalla","fromSeconds":481.76},{"label":"Llamadas a revisión","fromSeconds":524.82},{"label":"Consumo y taller","fromSeconds":575.1},{"label":"Precios","fromSeconds":629.5},{"label":"Rivales","fromSeconds":673.64},{"label":"Veredicto","fromSeconds":718.8}],
  fx: true,
  cards: [{"name":"Ford Puma","lines":["+ Etiqueta ECO","+ 456 l de maletero","- Correa en aceite para la bomba de aceite"],"cut":"assets/cut/img-ford-puma-2025.png","side":"left","mode":"spec","sub":"DESDE ≈ 22.500 €","fromSeconds":675.66,"durationInSeconds":6.5},{"name":"Renault Captur","lines":["+ Híbrido E-Tech de 160 CV","≈ 27.900 € el híbrido"],"cut":"assets/cut/img-renault-captur-2024.png","side":"right","mode":"spec","sub":"DESDE ≈ 21.100 €","fromSeconds":692.66,"durationInSeconds":6},{"name":"Skoda Kamiq","lines":["+ Misma base y motores","+ 400 l de maletero"],"cut":"assets/cut/img-skoda-kamiq-2024.png","side":"left","mode":"spec","sub":"DESDE ≈ 19.500 €","fromSeconds":703.7,"durationInSeconds":6}],
  lang: "es",
  badges: [{"rank":"","label":"Ford Puma","fromSeconds":675.06,"durationInSeconds":17},{"rank":"","label":"Renault Captur","fromSeconds":692.06,"durationInSeconds":11.04},{"rank":"","label":"Skoda Kamiq","fromSeconds":703.1,"durationInSeconds":15.7}],
  kit: [{"kind":"impact","text":"*149* coches","fromSeconds":0.75,"durationInSeconds":3},{"kind":"vs","title":"SUV HECHOS EN ESPAÑA · ENE-NOV 2026","a":{"name":"Seat Arona","cut":"assets/cut/img-seat-arona-2025.png"},"b":{"name":"Peugeot 2008","cut":"assets/cut/img-peugeot-2008-ii-facelift.png"},"rows":[{"label":"Matriculados","a":"18.536","b":"18.387","win":"a"},{"label":"Fábrica","a":"Martorell","b":"Vigo"}],"fromSeconds":7.07,"durationInSeconds":7},{"kind":"introgrid","kicker":"EN EL ELEVADOR","title":"Historia *clínica*","items":[{"rank":"1","name":"Motores"},{"rank":"2","name":"Bomba de agua"},{"rank":"3","name":"Caja DSG"},{"rank":"4","name":"Frenos y dirección"},{"rank":"5","name":"Pantalla"}],"fromSeconds":29.18,"durationInSeconds":5},{"kind":"chip","text":"Una pieza: 10 veces la media","tone":"bad","fromSeconds":41.64,"durationInSeconds":3.5},{"kind":"chip","text":"Extra de ≈ 1.200 €… que puede costar el doble","tone":"warn","fromSeconds":47.69,"durationInSeconds":3.5},{"kind":"impact","text":"Al *elevador*","fromSeconds":57.31,"durationInSeconds":3},{"kind":"spec","name":"Seat Arona","sub":"FICHA DEL PACIENTE · DESDE 2017","cut":"assets/cut/img-seat-arona-2025.png","side":"left","chips":["+ Plataforma del Ibiza","+ ≈ 4,14 m de largo","+ 400 l de maletero","Restyling: 2021 y finales de 2025"],"fromSeconds":63.54,"durationInSeconds":6.5},{"kind":"chip","text":"2021: interior nuevo y pantalla flotante","tone":"info","fromSeconds":75.98,"durationInSeconds":3.5},{"kind":"chip","text":"Finales de 2025: frontal nuevo, mismos gasolina","tone":"info","fromSeconds":80.4,"durationInSeconds":3.5},{"kind":"delta","title":"Matriculaciones ene-nov 2026","a":{"label":"Seat Ibiza","value":25322},"b":{"label":"Seat Arona","value":18536},"goodIsUp":true,"source":"ANFAC · MOTOR16","fromSeconds":90.7,"durationInSeconds":4},{"kind":"spec","name":"1.0 TSI","sub":"FAMILIA EA211 · 999 CM³","cut":"assets/cut/img-seat-arona-2024.png","side":"right","chips":["3 cilindros, turbo, inyección directa","95 CV: CHZL","115 CV: CHZJ","+ Correa de distribución seca"],"fromSeconds":106.48,"durationInSeconds":7.5},{"kind":"impact","text":"Correa *seca*","fromSeconds":138.08,"durationInSeconds":3},{"kind":"vs","title":"¿CUÁNDO SE CAMBIA LA CORREA?","a":{"name":"ADAC"},"b":{"name":"Carwow España"},"rows":[{"label":"Kilómetros","a":"210.000","b":"120.000"},{"label":"Coste","a":"≈ 650 €","b":"≈ 635 € con bomba"}],"fromSeconds":149.77,"durationInSeconds":8},{"kind":"verdict","verdict":"buy","text":"APTO","sub":"1.0 TSI: correa seca y motor sencillo","fromSeconds":167.68,"durationInSeconds":2.2},{"kind":"chip","text":"Bomba + termostato en carcasa de plástico","tone":"info","fromSeconds":175.98,"durationInSeconds":3.5},{"kind":"doc","source":"HELLA (1.4 TSI, MISMA FAMILIA EA211)","title":"Bomba de agua","lines":["El calor envejece [[la junta]]","Goteo lento, a veces solo en caliente","Cambiar [[el conjunto entero]]"],"footer":"Hella · información técnica","fromSeconds":188.16,"durationInSeconds":4.5},{"kind":"chip","text":"¿Rellenas cada pocos meses? Hay fuga","tone":"bad","fromSeconds":211.19,"durationInSeconds":3.5},{"kind":"verdict","verdict":"wait","text":"VIGILAR","sub":"Bomba de agua: nivel y restos de refrigerante","fromSeconds":219.63,"durationInSeconds":2.2},{"kind":"impact","text":"Efecto | *canguro*","fromSeconds":241.46,"durationInSeconds":3},{"kind":"chip","text":"Actualización: febrero de 2020","tone":"info","fromSeconds":253.66,"durationInSeconds":3.5},{"kind":"verdict","verdict":"wait","text":"CON PAPELES","sub":"1.5 manual de los primeros años","fromSeconds":266.73,"durationInSeconds":2.2},{"kind":"chip","text":"DSG de 7 marchas · DQ200","tone":"info","fromSeconds":280.84,"durationInSeconds":3.5},{"kind":"impact","text":"2 embragues | *en seco*","fromSeconds":283.8,"durationInSeconds":3},{"kind":"chip","text":"Atasco = calor y desgaste","tone":"bad","fromSeconds":291.74,"durationInSeconds":3.5},{"kind":"summary","title":"Lo que cuesta la DQ200","columns":["","REPARACIÓN","EUROS","",""],"rows":[{"name":"Embragues","a":"1.000-1.800 €"},{"name":"Mecatrónica reconstruida","a":"1.200-2.000 €"},{"name":"Mecatrónica nueva","a":"hasta 2.500 €"}],"fromSeconds":319.37,"durationInSeconds":6},{"kind":"impact","text":"*2.242 €*","fromSeconds":331.19,"durationInSeconds":3},{"kind":"delta","title":"La cuenta del automático (€)","a":{"label":"Extra al comprar","value":1200},"b":{"label":"Mecatrónica nueva","value":2500},"goodIsUp":false,"source":"COCHES.COM · AUTOCOPILOT","fromSeconds":340.43,"durationInSeconds":4},{"kind":"verdict","verdict":"avoid","text":"CUIDADO","sub":"DSG + ciudad + sin facturas","fromSeconds":349.34,"durationInSeconds":2.2},{"kind":"chip","text":"Embrague manual: ≈ 1.400 € (ADAC)","tone":"info","fromSeconds":356.39,"durationInSeconds":3.5},{"kind":"vs","title":"KM77 · MISMO RECORRIDO","a":{"name":"1.6 TDI 95"},"b":{"name":"1.0 TSI 115"},"rows":[{"label":"Tranquilo","a":"5,3 l","b":"6,0 l","win":"a"},{"label":"Rápido","a":"6,0 l","b":"7,1 l","win":"a"}],"fromSeconds":375.99,"durationInSeconds":7.5},{"kind":"chip","text":"Diésel: solo mucha carretera","tone":"warn","fromSeconds":387.72,"durationInSeconds":3.5},{"kind":"chip","text":"1.0 TGI · 90 CV · etiqueta ECO","tone":"good","fromSeconds":396.95,"durationInSeconds":3.5},{"kind":"impact","text":"El problema: | *el mapa*","fromSeconds":410.3,"durationInSeconds":3},{"kind":"summary","title":"TÜV-Report 2026 (Alemania)","columns":["","DEFECTOS IMPORTANTES","ARONA","MEDIA",""],"rows":[{"name":"2-3 años","a":"8,3 %","b":"6,5 %","verdict":"avoid"},{"name":"6-7 años","a":"10,4 %","b":"13,6 %","verdict":"buy"}],"verdictLabels":{"buy":"MEJOR","avoid":"PEOR"},"fromSeconds":432.43,"durationInSeconds":8},{"kind":"impact","text":"Envejece *mejor*","fromSeconds":440.9,"durationInSeconds":3},{"kind":"impact","text":"Rótulas: *×10*","fromSeconds":447.43,"durationInSeconds":3},{"kind":"chip","text":"¿Clac en un badén? Mira las rótulas","tone":"warn","fromSeconds":455.19,"durationInSeconds":3.5},{"kind":"chip","text":"Discos: flojean en todas las edades","tone":"warn","pos":"topleft","fromSeconds":458.5,"durationInSeconds":3.5},{"kind":"delta","title":"Frenos traseros · ADAC (€)","a":{"label":"1.0 TSI 95","value":900},"b":{"label":"1.0 TSI 115","value":500},"goodIsUp":false,"source":"ADAC · COSTES DE TALLER","fromSeconds":476.02,"durationInSeconds":4},{"kind":"doc","source":"RECLAMACIÓN EN LA OCU","title":"Arona FR de 2022","lines":["La pantalla se reiniciaba sola","[[4 visitas al taller]] en menos de 5 meses","Caso suelto, no una estadística"],"footer":"ocu.org · reclamar","fromSeconds":500.12,"durationInSeconds":4.5},{"kind":"chip","text":"2021: atención a la bomba de combustible (ADAC)","tone":"warn","fromSeconds":517.15,"durationInSeconds":3.5},{"kind":"impact","text":"5 campañas | *gratis*","fromSeconds":527.47,"durationInSeconds":3},{"kind":"chip","text":"1 · Mayo 2018 · cinturón trasero","tone":"info","pos":"topleft","fromSeconds":530.51,"durationInSeconds":3.5},{"kind":"chip","text":"2 · Febrero 2019 · freno de mano","tone":"bad","pos":"topleft","fromSeconds":537.74,"durationInSeconds":3.5},{"kind":"chip","text":"3 · Febrero 2020 · airbag del conductor","tone":"bad","pos":"topleft","fromSeconds":545.2,"durationInSeconds":3.5},{"kind":"chip","text":"4 · Otoño 2021 · aviso de cinturones","tone":"info","pos":"topleft","fromSeconds":550.81,"durationInSeconds":3.5},{"kind":"doc","source":"CAMPAÑA 69U1","title":"Airbag del acompañante","lines":["Fabricados [[sep 2022 – abr 2025]]","Podría romperse al saltar","Comprueba el bastidor en la web de SEAT"],"footer":"España no figura en la lista · ojo con importados","fromSeconds":565.36,"durationInSeconds":4.5},{"kind":"summary","title":"Consumo real (l/100 km)","columns":["","MOTOR Y USO","LITROS","",""],"rows":[{"name":"95 CV · mixto (Motor1)","a":"6,4"},{"name":"95 CV · autopista (Motor1)","a":"6,6"},{"name":"115 CV · carretera","a":"5,5"},{"name":"115 CV · ciudad","a":"6,0"}],"fromSeconds":580.79,"durationInSeconds":7},{"kind":"impact","text":"Aceite: *15.000 km* | o 1 año","fromSeconds":616.53,"durationInSeconds":3},{"kind":"summary","title":"Nuevo · ofertas, dic 2026","columns":["","VERSIÓN","DESDE","",""],"rows":[{"name":"1.0 TSI 95","a":"≈ 18.900 €"},{"name":"1.0 TSI 115 manual","a":"≈ 20.100 €","verdict":"buy"},{"name":"1.0 TSI 115 DSG","a":"≈ 21.300 €"},{"name":"1.5 TSI 150 DSG","a":"≈ 22.500 €"}],"verdictLabels":{"buy":"LA BUENA"},"fromSeconds":636.99,"durationInSeconds":8.5},{"kind":"chip","text":"2018 · 66-150.000 km: 10.600-13.200 €","tone":"info","fromSeconds":652.43,"durationInSeconds":3.5},{"kind":"chip","text":"2023 · 48.000 km: ≈ 14.800 €","tone":"good","fromSeconds":659.42,"durationInSeconds":3.5},{"kind":"chip","text":"2024 DSG · 40.000 km: ≈ 15.000 €","tone":"info","fromSeconds":663.92,"durationInSeconds":3.5},{"kind":"impact","text":"2 años = *−6.000 €*","fromSeconds":669.48,"durationInSeconds":3},{"kind":"introgrid","kicker":"A PRECIO PARECIDO","title":"Los *rivales*","items":[{"name":"Ford Puma","cut":"assets/cut/img-ford-puma-2025.png"},{"name":"Renault Captur","cut":"assets/cut/img-renault-captur-2024.png"},{"name":"Skoda Kamiq","cut":"assets/cut/img-skoda-kamiq-2024.png"}],"fromSeconds":673.64,"durationInSeconds":3},{"kind":"chip","text":"Puma: correa en aceite para la bomba de aceite","tone":"bad","fromSeconds":686.87,"durationInSeconds":3.5},{"kind":"impact","text":"Elige *descuento*","fromSeconds":711.32,"durationInSeconds":3},{"kind":"summary","title":"Desde…","columns":["","MODELO","PRECIO","ETIQUETA",""],"rows":[{"name":"Seat Arona","cut":"assets/cut/img-seat-arona-2025.png","a":"≈ 18.900 €","b":"C"},{"name":"Skoda Kamiq","cut":"assets/cut/img-skoda-kamiq-2024.png","a":"≈ 19.500 €","b":"C"},{"name":"Renault Captur","cut":"assets/cut/img-renault-captur-2024.png","a":"≈ 21.100 €","b":"ECO (híbrido)"},{"name":"Ford Puma","cut":"assets/cut/img-ford-puma-2025.png","a":"≈ 22.500 €","b":"ECO"}],"fromSeconds":714.42,"durationInSeconds":7},{"kind":"impact","text":"Sí. | Pero *no cualquiera*","fromSeconds":721.76,"durationInSeconds":3},{"kind":"verdict","verdict":"buy","text":"COMPRAR","sub":"1.0 TSI 110/115 manual · 2021 en adelante","fromSeconds":724.86,"durationInSeconds":2.2},{"kind":"spec","name":"La compra","sub":"SEAT ARONA 1.0 TSI 110/115 MANUAL","cut":"assets/cut/img-seat-arona-2024.png","side":"left","chips":["+ Motor sencillo","+ Correa seca","+ Sin la caja delicada","+ Depreciación ya pagada"],"fromSeconds":730.53,"durationInSeconds":6.5},{"kind":"chip","text":"95 CV manual 2018-2019: vale para ciudad","tone":"good","fromSeconds":743.04,"durationInSeconds":3.5},{"kind":"verdict","verdict":"wait","text":"DEPENDE","sub":"Diésel o 1.5 automático: solo carretera","fromSeconds":746.57,"durationInSeconds":2.2},{"kind":"verdict","verdict":"avoid","text":"EVITAR","sub":"1.5 manual sin actualizar · DSG urbano de +100.000 km","fromSeconds":754.26,"durationInSeconds":2.2},{"kind":"chip","text":"Arona microhíbrido: previsto verano de 2027","tone":"info","fromSeconds":766,"durationInSeconds":3.5},{"kind":"introgrid","kicker":"ANTES DE PAGAR","title":"*5* gestos","items":[{"rank":"1","name":"Arranque en frío"},{"rank":"2","name":"Refrigerante"},{"rank":"3","name":"Badén sin radio"},{"rank":"4","name":"20 min de pantalla"},{"rank":"5","name":"Bastidor"}],"fromSeconds":772.26,"durationInSeconds":7.5},{"kind":"comment","question":"¿Qué motor, cuántos km y qué se ha roto? ¿Manual o automático?","fromSeconds":783.89,"durationInSeconds":4}],
  theme: {"seed":"arona-2027","accent":"cian","font":"saira","transitions":["push","glitch"]},
};
