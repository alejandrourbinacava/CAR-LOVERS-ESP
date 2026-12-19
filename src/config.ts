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
  totalDurationInSeconds: 719.75,
  shots: [
  { clipSrc: "assets/shots-mgzs/shot-8e515a2885.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-7c0bd87be5.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/img-clean/img-dacia-sandero-2021-8.jpg", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: true, sfx: true },
  { clipSrc: "assets/img-clean/img-toyota-corolla-e210-hatchback-facelift-9.jpg", durationInSeconds: 2.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: true, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-acb96250c9.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-bf0c3d050f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-9b934ebf5c.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-53b1094d75.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-571058fdbd.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-ee20f900fa.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-54f9357370.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-e8b76ba17d.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-88ca1c27e5.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-f987c9210d.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-14c0f74462.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-b7f40311b2.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-mgzs/shot-f12855b10c.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-aedea90715.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ebaf4e6443.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-4cd1084ce9.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-708a3acc6c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-08a6e9368b.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-4a9ad6ffef.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-95e81fcaf5.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-bd3d477581.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-dbe3a3ae9b.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-e841d2b9cc.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-e739051ded.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ad1a0d4869.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-482dd3cc61.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-53c2343936.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-f0fa5149c1.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-f647b7251a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-fbf19e2387.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-85d2534c3c.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b818d41b70.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-150022004f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b20353be22.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c0ddbc3bdf.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-cdd933a6f9.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-a91d3ece3b.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-bc5c27cf4a.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-0cca8fd393.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-828a4f478a.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-f7a2e3ee1d.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-7151c19a80.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c7df9f9db8.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c8602acf4a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-f3cbc3f699.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-e9fe3cd59b.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-2a79cc2a13.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-9c67e256c4.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-db4a43dd5a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-013d43750d.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-8cbf07fbad.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-355541efeb.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d07d7664ca.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-6a7be440ac.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-4dad4f0824.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-cab0a42d71.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-105cb10d4d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d2e424ddd7.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d46569695c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ce5845b55f.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c18e21cb00.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b352d0b9f7.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-132490de20.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-71d68a2d8e.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-5d71cea383.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-28afba76f7.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-fe0e4c6af1.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-fbedcb03cd.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ba42634040.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-cbf311b215.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-567dc08786.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-e39d0b2b1a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-974d252d58.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-503d232a67.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-8050ff5bb3.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-f6c6a18d0a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-2cff400971.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b7523f4e27.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-da68c2ddbf.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-9fb365c3b6.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d1a4fcb05a.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-20f5709111.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-da642aa07c.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-16a3f5c3b7.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c27190a5c6.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-bd090dac8c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b8f280781b.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-0c704d1224.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-297dd16460.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-7121e36b41.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-9951458948.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-64f5e7be32.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-0b235c51fc.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-a928ca2729.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-cd0ab1e3db.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d2171d1498.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c070c2da5e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-35d0d7d13e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d47c60ecc3.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b222d938c5.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-1fde2f9a4a.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-6558ce9255.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-5c41923ff7.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c8c7fac59d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-a37b35e858.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-3a23fc451e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-107900d23e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d3976459b5.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ed41f46a8d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-606ceff3e2.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-87a1cb5853.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-f9a79bac05.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c2b11004c5.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-7bb6840006.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-8ad5b40787.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b7ee82ac7e.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-64afe5ffb5.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-59f9eb7d87.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-58fea3fa81.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-39980dd5ca.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-16d22d3e6c.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ba96182832.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-5a6a9bc200.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-77a8fef3c4.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-81d9116acd.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-cf9b47b585.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-3594a1701f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-2c7bb04b59.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-f95c3fa4ea.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-bde7de4ec2.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-7dde52a093.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-bd765be79a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b0bea2dbf2.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-158ca3a63d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c44d06abaf.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-fc4d5fc1bc.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-75563a2410.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-5a65537072.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-fb6113b13e.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-7b91f4dbc9.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-66665811a4.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-7eb1802140.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-5b6ef8ec57.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-775a8758db.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-33ed999516.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-6a5b314296.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-43529fdf3f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ffa2b5d680.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-54ae7a04f6.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-0f4e3a587c.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d9b9965c43.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-4ad8744d1c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-0814059222.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-03ca2e9c0d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-8aa69e33dc.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-bd00b68a11.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-24bcc5af5d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-9b313587db.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-6096521655.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-0e9ea1696a.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-02bf5c8923.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-b47e574ced.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-fe51bc98ea.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-58d408d3a2.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-8d308ecf81.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-0217502f62.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-c15afee3c9.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-d05534a39e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-4b1981756c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ddd57a3823.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-12682da2e4.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-25cd50ea54.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-3e1fa031f6.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-7ef78009a9.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-743d451535.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-4953000bd3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-487998da2a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-ea7737e8b4.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-mgzs/shot-60f50305fc.mp4", durationInSeconds: 2.25, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false }
  ],
  overlays: [
  { kind: "hook", text: "MG ZS HYBRID+\nN.º 1 EN ESPAÑA · NOVIEMBRE 2026", fromSeconds: 5.19, durationInSeconds: 2.6 },
  { kind: "caption", text: "NI EL SANDERO · NI EL IBIZA · NI EL COROLLA", fromSeconds: 9.84, durationInSeconds: 2.5 },
  { kind: "hook", text: "QUÉ LLEVA · CUÁNTO GASTA\nQUÉ PIDE A LOS 100.000 KM", fromSeconds: 25.82, durationInSeconds: 2.6 },
  { kind: "caption", text: "UNA CONDICIÓN DE LA GARANTÍA: ¿GANGA O TRAMPA?", fromSeconds: 46.8, durationInSeconds: 2.5 },
  { kind: "stat", value: "21.939", sub: "MG ZS · ENERO-NOVIEMBRE 2026 · TODAS SUS VERSIONES (ANFAC)", fromSeconds: 68.11, durationInSeconds: 2.8 },
  { kind: "stat", value: "≈ 23.200 €", sub: "ZS HYBRID+ ESTÁNDAR · AL CONTADO · DICIEMBRE 2026", fromSeconds: 85.48, durationInSeconds: 2.8 },
  { kind: "caption", text: "HYBRID+ ≠ HÍBRIDO DE TOYOTA", fromSeconds: 104.94, durationInSeconds: 2.5 },
  { kind: "caption", text: "EL PAPEL NO HACE 100.000 KM", fromSeconds: 107.59, durationInSeconds: 2.5 },
  { kind: "caption", text: "A BAJA VELOCIDAD TIRA EL ELÉCTRICO · LA GASOLINA CARGA", fromSeconds: 144.39, durationInSeconds: 2.5 },
  { kind: "stat", value: "196 CV", sub: "SOLO CON LA BATERÍA CARGADA", fromSeconds: 166.43, durationInSeconds: 2.8 },
  { kind: "caption", text: "AUSTRALIA · NO FUE UNA LLAMADA A REVISIÓN", fromSeconds: 211.41, durationInSeconds: 2.5 },
  { kind: "caption", text: "PRUÉBALO EN UNA CUESTA LARGA ANTES DE FIRMAR", fromSeconds: 224.76, durationInSeconds: 2.5 },
  { kind: "stat", value: "+0,5 l", sub: "CADA 100 KM FRENTE AL DUSTER HÍBRIDO (MOTOR1)", fromSeconds: 263.77, durationInSeconds: 2.8 },
  { kind: "stat", value: "85.590", sub: "CONDUCTORES ENCUESTADOS · OCU Y ASOCIACIONES EUROPEAS · 2026", fromSeconds: 279.4, durationInSeconds: 2.8 },
  { kind: "caption", text: "LA ENCUESTA MIRA COCHES DE HASTA 12 AÑOS", fromSeconds: 294.11, durationInSeconds: 2.5 },
  { kind: "caption", text: "NO ES EL MISMO COCHE · ES LA MISMA MARCA", fromSeconds: 326.48, durationInSeconds: 2.5 },
  { kind: "caption", text: "REVISIÓN: CADA AÑO O CADA 24.000 KM", fromSeconds: 366.73, durationInSeconds: 2.5 },
  { kind: "caption", text: "PARADOJA: PASTILLAS QUE DURAN · DISCOS QUE SE OXIDAN", fromSeconds: 387.57, durationInSeconds: 2.5 },
  { kind: "caption", text: "DE 2.ª A 3.ª: CAMBIO LENTO A ≈ 105 KM/H", fromSeconds: 437.91, durationInSeconds: 2.5 },
  { kind: "caption", text: "TALLER INDEPENDIENTE: SÍ, SI SIGUE EL PLAN DEL FABRICANTE", fromSeconds: 475.57, durationInSeconds: 2.5 },
  { kind: "caption", text: "CONDICIONES POR ESCRITO · GUARDA CADA FACTURA", fromSeconds: 500.64, durationInSeconds: 2.5 },
  { kind: "caption", text: "LA CIFRA DE SEGUNDA MANO", fromSeconds: 535.46, durationInSeconds: 2.5 },
  { kind: "caption", text: "KILOMETRAJES MUY ALTOS · TÍPICO DE FLOTAS", fromSeconds: 559.76, durationInSeconds: 2.5 },
  { kind: "caption", text: "LA GARANTÍA ES LA MITAD DE LA COMPRA", fromSeconds: 677.27, durationInSeconds: 2.5 },
  { kind: "caption", text: "BATERÍA CORTA · CAJA SIN HISTORIAL · MARCA POR DEMOSTRAR", fromSeconds: 695.6, durationInSeconds: 2.5 },
  { kind: "hook", text: "SUSCRÍBETE\nCAR LOVERS ESPAÑOL", fromSeconds: 715.9, durationInSeconds: 2.6 }
  ],
  pins: [

  ],
  tags: [{"code":"1.5 ATMOSFÉRICO · CICLO ATKINSON","name":"Sin turbo · 102 CV","verdict":"yes","fromSeconds":109.88,"durationInSeconds":8.64},{"code":"BATERÍA 1,83 KWH · 0,92 ÚTILES","name":"Menos de 1 kWh útil","verdict":"no","fromSeconds":133.58,"durationInSeconds":4.43},{"code":"80-120 KM/H CON LA BATERÍA VACÍA: 14,5 S","name":"Como un Fabia de 80 CV","verdict":"no","fromSeconds":183.62,"durationInSeconds":11.37},{"code":"CIUDAD ≈ 4,5 L/100 KM","name":"En ciudad, buen híbrido","verdict":"yes","fromSeconds":234.51,"durationInSeconds":8.77},{"code":"AUTOPISTA CON BATERÍA DESCARGADA: 7 L/100 KM","name":"Gasta como un gasolina normal","verdict":"no","fromSeconds":246.28,"durationInSeconds":17.57},{"code":"OCU 2026 · MG 72 SOBRE 100","name":"Penúltima de 39 marcas","verdict":"no","fromSeconds":280.4,"durationInSeconds":12.56},{"code":"ALMACÉN DE RECAMBIOS · ENTREGA EN 24 H","name":"Cabanillas del Campo (Guadalajara)","verdict":"yes","fromSeconds":344.33,"durationInSeconds":12.48},{"code":"GARANTÍA 7 AÑOS / 150.000 KM","name":"Cubre también la parte híbrida","verdict":"yes","fromSeconds":455.31,"durationInSeconds":12.47},{"code":"EURO NCAP 2024 · 4 ESTRELLAS","name":"Sin airbag central ni de rodilla","verdict":"no","fromSeconds":507.53,"durationInSeconds":18.96},{"code":"DACIA DUSTER HYBRID 155 · ≈ 26.290 €","name":"Medio litro menos · OCU 84","verdict":"yes","fromSeconds":579.72,"durationInSeconds":10.06},{"code":"TOYOTA YARIS CROSS HÍBRIDO · 27.050 €","name":"Toyota 91 · Relax hasta 15 años","verdict":"yes","fromSeconds":592.78,"durationInSeconds":11.98},{"code":"KIA NIRO HÍBRIDO · ≈ 25.600 €","name":"Kia 89 · 7 años de garantía","verdict":"yes","fromSeconds":613.83,"durationInSeconds":5.16},{"code":"SEAT ARONA 1.0 TSI · ≈ 20.460 €","name":"No es híbrido: etiqueta C","verdict":"no","fromSeconds":621.99,"durationInSeconds":5.79}],
  chapters: [{"label":"El más vendido","fromSeconds":1.72},{"label":"Por qué se vende","fromSeconds":51.93},{"label":"Debajo del capó","fromSeconds":100.96},{"label":"Talón de Aquiles","fromSeconds":163.52},{"label":"Consumo real","fromSeconds":227.34},{"label":"Fiabilidad","fromSeconds":272.54},{"label":"Visión de taller","fromSeconds":357},{"label":"La garantía","fromSeconds":450.14},{"label":"Seguridad","fromSeconds":502.2},{"label":"Lo que pierde","fromSeconds":532.63},{"label":"Rivales","fromSeconds":572.88},{"label":"Veredicto","fromSeconds":634.48},{"label":"Lo que yo haría","fromSeconds":682.82}],
  fx: true,
  cards: [{"name":"Dacia Duster Hybrid 155","lines":["+ Medio litro menos (Motor1)","+ Dacia: 84 en la OCU"],"cut":"assets/cut/img-dacia-duster-2024.png","side":"right","mode":"spec","sub":"≈ 26.290 €","fromSeconds":582.79,"durationInSeconds":6},{"name":"Toyota Yaris Cross Hybrid","lines":["+ Toyota: 91 en la OCU","+ Relax: hasta 15 años / 250.000 km"],"cut":"assets/cut/img-toyota-yaris-cross-2024.png","side":"left","mode":"spec","sub":"DESDE 27.050 € AL CONTADO","fromSeconds":591.48,"durationInSeconds":6},{"name":"Toyota C-HR 140H","lines":["- Mucho más caro","+ Toyota: 91 en la OCU"],"cut":"assets/cut/img-toyota-c-hr-ii-hybrid.png","side":"right","mode":"spec","sub":"≈ 30.750 € CON DESCUENTO","fromSeconds":606.46,"durationInSeconds":6},{"name":"Kia Niro HEV","lines":["+ Kia: 89 en la OCU","+ 7 años de garantía"],"cut":"assets/cut/img-kia-niro-hybrid-2022.png","side":"left","mode":"spec","sub":"DESDE ≈ 25.600 € CON DESCUENTOS","fromSeconds":612.53,"durationInSeconds":6},{"name":"Seat Arona 1.0 TSI","lines":["+ Más barato","- No es híbrido: etiqueta C"],"cut":"assets/cut/img-seat-arona-2024.png","side":"right","mode":"spec","sub":"DESDE ≈ 20.460 € CON DESCUENTOS","fromSeconds":620.69,"durationInSeconds":6},{"name":"MG ZS Hybrid+","lines":["+ Barato, potente y bien resuelto en ciudad","! Batería corta · caja sin historial"],"cut":"assets/cut/img-mg-zs-hybrid-2025.png","side":"left","mode":"spec","sub":"LO QUE YO HARÍA","fromSeconds":685.38,"durationInSeconds":6}],
  lang: "es",
  badges: [{"rank":"","label":"Dacia Duster Hybrid 155","fromSeconds":582.29,"durationInSeconds":7.69},{"rank":"","label":"Toyota Yaris Cross Hybrid","fromSeconds":589.98,"durationInSeconds":14.98},{"rank":"","label":"Toyota C-HR 140H","fromSeconds":604.96,"durationInSeconds":6.06},{"rank":"","label":"Kia Niro HEV","fromSeconds":611.03,"durationInSeconds":8.16},{"rank":"","label":"Seat Arona 1.0 TSI","fromSeconds":619.19,"durationInSeconds":15.29},{"rank":"","label":"MG ZS Hybrid+","fromSeconds":683.88,"durationInSeconds":35.87}],
  kit: [{"kind":"impact","text":"*3.450* en un mes","fromSeconds":2.04,"durationInSeconds":3},{"kind":"chip","text":"N.º 1 en noviembre de 2026","tone":"info","fromSeconds":8.16,"durationInSeconds":3.5,"pos":"topleft"},{"kind":"doc","source":"OCU","title":"Fiabilidad de marcas 2026","lines":["85.590 conductores · 39 marcas","MG: [[72 sobre 100]] · penúltima de 39"],"footer":"ocu.org · 2026","fromSeconds":14.1,"durationInSeconds":4.5},{"kind":"impact","text":"Más vendido ≠ más fiable","fromSeconds":22.67,"durationInSeconds":3},{"kind":"chip","text":"196 CV… o 80","tone":"warn","pos":"topleft","fromSeconds":40.59,"durationInSeconds":3.5},{"kind":"delta","title":"MG ZS · matriculaciones","a":{"label":"2025","value":23731},"b":{"label":"ene-nov 2026","value":21939},"goodIsUp":false,"delta":"SUV N.º 1","source":"ANFAC","fromSeconds":58.2,"durationInSeconds":4},{"kind":"vs","title":"SUV MÁS VENDIDO 2026","a":{"name":"MG ZS","cut":"assets/cut/img-mg-zs-hybrid-2025.png"},"b":{"name":"Toyota C-HR","cut":"assets/cut/img-toyota-c-hr-ii-hybrid.png"},"rows":[{"label":"Ene-nov 2026","a":"21.939","b":"21.128","win":"a"}],"fromSeconds":72.86,"durationInSeconds":6},{"kind":"spec","name":"MG ZS Hybrid+","sub":"1.5 + ELÉCTRICO · ESTÁNDAR","cut":"assets/cut/img-mg-zs-hybrid-2025.png","side":"left","chips":["+ 196 CV","+ Etiqueta ECO","+ 7 años de garantía","≈ 23.200 € contado · ≈ 19.900 € financiado"],"fromSeconds":78.96,"durationInSeconds":5},{"kind":"impact","text":"Sobre el papel… | *ganga*","fromSeconds":94.99,"durationInSeconds":3},{"kind":"parallax","name":"MG ZS Hybrid+","sub":"1.5 ATMOSFÉRICO + 2 ELÉCTRICOS · CAJA DHT","cut":"assets/cut/img-mg-zs-hybrid-2025.png","bg":"assets/cut/img-mg-zs-hybrid-second-generation.png","bgIsImage":true,"fromSeconds":99.8,"durationInSeconds":5},{"kind":"chip","text":"1.5 atmosférico · 102 CV · 128 Nm","tone":"info","fromSeconds":107.08,"durationInSeconds":3.5,"pos":"topleft"},{"kind":"chip","text":"Eléctrico 136 CV · 250 Nm","tone":"good","fromSeconds":118.72,"durationInSeconds":3.5},{"kind":"chip","text":"Generador 61 CV","tone":"info","fromSeconds":125.88,"durationInSeconds":3.5},{"kind":"delta","title":"Batería híbrida (kWh)","a":{"label":"Total","value":1.83},"b":{"label":"Útil","value":0.92},"goodIsUp":true,"delta":"< 1 kWh útil","source":"KM77 · FICHA TÉCNICA","fromSeconds":134.35,"durationInSeconds":4},{"kind":"chip","text":"Caja DHT de 3 marchas","tone":"warn","fromSeconds":138.21,"durationInSeconds":3.5},{"kind":"chip","text":"Sin turbo · sin embrague","tone":"good","pos":"topleft","fromSeconds":155.56,"durationInSeconds":3.5},{"kind":"delta","title":"80-120 km/h (segundos)","a":{"label":"Batería cargada","value":5.8},"b":{"label":"Batería vacía","value":14.5},"goodIsUp":false,"source":"KM77","fromSeconds":172.4,"durationInSeconds":4},{"kind":"impact","text":"196 CV ≠ 196 CV *siempre*","fromSeconds":183.71,"durationInSeconds":3},{"kind":"chip","text":"Somosierra a fondo: 100 km/h","tone":"bad","fromSeconds":189.02,"durationInSeconds":3.5},{"kind":"doc","source":"MG AUSTRALIA (VÍA CAREXPERT)","title":"Actualización de software ZS Hybrid+","lines":["Carga más la batería cuando detecta carga","El motor entra antes [[en subidas y a más de 100 km/h]]"],"footer":"carexpert.com.au · diciembre 2024","fromSeconds":196.51,"durationInSeconds":4.5},{"kind":"chip","text":"Pide el software al día","tone":"warn","pos":"topleft","fromSeconds":216.81,"durationInSeconds":3.5},{"kind":"summary","title":"Consumo real (l/100 km)","columns":["","PRUEBA","CONSUMO","",""],"rows":[{"name":"Homologado","a":"5,0"},{"name":"km77 · ciudad","a":"≈ 4,5"},{"name":"km77 · mixto","a":"5,0-5,5"},{"name":"km77 · autovía a 120","a":"6,7"},{"name":"Motor1 · mixto, batería descargada","a":"6,0"},{"name":"Motor1 · autopista, batería descargada","a":"7,0"}],"fromSeconds":228.81,"durationInSeconds":7},{"kind":"impact","text":"Ciudad: *híbrido* | Autopista: gasolina","fromSeconds":250.87,"durationInSeconds":3},{"kind":"vs","title":"MISMO RECORRIDO · MOTOR1","a":{"name":"MG ZS Hybrid+","cut":"assets/cut/img-mg-zs-hybrid-2025.png"},"b":{"name":"Dacia Duster híbrido","cut":"assets/cut/img-dacia-duster-2024.png"},"rows":[{"label":"Consumo","a":"5,33 l","b":"4,83 l","win":"b"},{"label":"OCU marca","a":"72","b":"84","win":"b"}],"fromSeconds":257.62,"durationInSeconds":6},{"kind":"chip","text":"+500 l · más de 700 € en 100.000 km","tone":"bad","fromSeconds":264.7,"durationInSeconds":3.5},{"kind":"summary","title":"OCU 2026 · fiabilidad de marca","columns":["","MARCA","NOTA","",""],"rows":[{"name":"Toyota","a":"91","verdict":"buy"},{"name":"Kia","a":"89","verdict":"buy"},{"name":"Dacia","a":"84","verdict":"wait"},{"name":"MG","a":"72","verdict":"avoid"},{"name":"Land Rover","a":"< 72","verdict":"avoid"}],"fromSeconds":284.25,"durationInSeconds":7},{"kind":"chip","text":"ZS Hybrid+: sin historial propio","tone":"warn","fromSeconds":304.7,"durationInSeconds":3.5},{"kind":"parallax","name":"MG4 eléctrico","sub":"TÜV-REPORT 2027 · ALEMANIA","cut":"assets/cut/img-mg4-electric-2023.png","bg":"assets/img-clean/img-mg4-electric-2025-6.jpg","bgIsImage":true,"fromSeconds":312.8,"durationInSeconds":5},{"kind":"doc","source":"TÜV-REPORT 2027 (ALEMANIA)","title":"MG4 eléctrico","lines":["Defectos importantes: [[16 %]] · puesto 108 de 109","Discos de freno: [[10,3 %]] (media: 1 %)"],"footer":"TÜV · no es la ITV española","fromSeconds":317.9,"durationInSeconds":4.5},{"kind":"chip","text":"Reclamaciones OCU: coche parado semanas","tone":"warn","pos":"topleft","fromSeconds":339.32,"durationInSeconds":3.5},{"kind":"spec","name":"Recambios MG España","sub":"CABANILLAS DEL CAMPO · 2025","cut":"assets/cut/img-mg-zs-hybrid-2025.png","side":"right","chips":["+ 10.000 m²","+ 2.000 referencias (90 %)","+ Entrega en 24 h","Más de 110 concesionarios"],"fromSeconds":343.68,"durationInSeconds":5},{"kind":"introgrid","kicker":"A LOS 100.000 KM","title":"Lo que te va a *pedir*","items":[{"rank":"1","name":"Mantenimiento"},{"rank":"2","name":"Frenos"},{"rank":"3","name":"Neumáticos"},{"rank":"4","name":"Batería híbrida"},{"rank":"5","name":"Caja de 3 marchas"}],"fromSeconds":360.4,"durationInSeconds":3.8},{"kind":"chip","text":"4 revisiones: 860-1.350 € (orientativo)","tone":"info","fromSeconds":372.56,"durationInSeconds":3.5},{"kind":"chip","text":"Mira los discos, no solo las pastillas","tone":"warn","fromSeconds":396.46,"durationInSeconds":3.5},{"kind":"chip","text":"215/60 R16 · medida barata","tone":"good","fromSeconds":405.63,"durationInSeconds":3.5},{"kind":"chip","text":"Batería: dentro de la garantía","tone":"good","pos":"topleft","fromSeconds":428.48,"durationInSeconds":3.5},{"kind":"impact","text":"Lo más caro = lo más *desconocido*","fromSeconds":446.1,"durationInSeconds":3},{"kind":"doc","source":"MG ESPAÑA","title":"Garantía","lines":["[[7 años o 150.000 km]] · lo que llegue antes","Cubre también la parte híbrida","Condición: cumplir el plan de mantenimiento"],"footer":"Pide las condiciones por escrito","fromSeconds":452.51,"durationInSeconds":4.5},{"kind":"chip","text":"15.000 km/año → 100.000 km en garantía","tone":"good","fromSeconds":463.73,"durationInSeconds":3.5},{"kind":"impact","text":"La trampa: *más allá de 150.000 km*","fromSeconds":486.92,"durationInSeconds":3},{"kind":"summary","title":"Euro NCAP 2024 · ★★★★","columns":["","ÁREA","NOTA","",""],"rows":[{"name":"Adultos","a":"75 %"},{"name":"Niños","a":"82 %"},{"name":"Peatones y ciclistas","a":"73 %"},{"name":"Asistentes","a":"76 %"}],"fromSeconds":504.73,"durationInSeconds":7},{"kind":"chip","text":"Sin airbag central ni de rodilla","tone":"bad","fromSeconds":521.85,"durationInSeconds":3.5},{"kind":"chip","text":"Climatizador solo táctil","tone":"warn","pos":"topleft","fromSeconds":529.42,"durationInSeconds":3.5},{"kind":"delta","title":"ZS Hybrid+ Luxury (€)","a":{"label":"Nuevo · dic 2026","value":26200},"b":{"label":"2025 · 30-45.000 km · 17.000-19.500 €","value":19500},"goodIsUp":true,"delta":"≈ −30 %","source":"PORTALES DE OCASIÓN · DIC 2026","fromSeconds":546.48,"durationInSeconds":4},{"kind":"impact","text":"Nuevo: lo pagas *tú* | De un año: lo paga otro","fromSeconds":567.1,"durationInSeconds":3},{"kind":"summary","title":"Rivales a precio parecido","columns":["","MODELO","PRECIO","OCU MARCA",""],"rows":[{"name":"MG ZS Hybrid+","cut":"assets/cut/img-mg-zs-hybrid-2025.png","a":"≈ 23.200 €","b":"72"},{"name":"Seat Arona 1.0 TSI","cut":"assets/cut/img-seat-arona-2024.png","a":"≈ 20.460 €","b":"—"},{"name":"Kia Niro híbrido","cut":"assets/cut/img-kia-niro-hybrid-2022.png","a":"≈ 25.600 €","b":"89"},{"name":"Dacia Duster Hybrid 155","cut":"assets/cut/img-dacia-duster-2024.png","a":"≈ 26.290 €","b":"84"},{"name":"Toyota Yaris Cross híbrido","cut":"assets/cut/img-toyota-yaris-cross-2024.png","a":"27.050 €","b":"91"},{"name":"Toyota C-HR 140H","cut":"assets/cut/img-toyota-c-hr-ii-hybrid.png","a":"≈ 30.750 €","b":"91"}],"fromSeconds":574.24,"durationInSeconds":7},{"kind":"chip","text":"Toyota Relax: hasta 15 años / 250.000 km","tone":"good","fromSeconds":598.28,"durationInSeconds":3.5},{"kind":"chip","text":"Arona: etiqueta C, no ECO","tone":"warn","fromSeconds":624.69,"durationInSeconds":3.5},{"kind":"vs","title":"BALANCE","a":{"name":"MG ZS Hybrid+","cut":"assets/cut/img-mg-zs-hybrid-2025.png"},"b":{"name":"Toyota Yaris Cross","cut":"assets/cut/img-toyota-yaris-cross-2024.png"},"rows":[{"label":"Precio","a":"≈ 23.200 €","b":"27.050 €","win":"a"},{"label":"Potencia","a":"196 CV","b":"Menos","win":"a"},{"label":"OCU marca","a":"72","b":"91","win":"b"},{"label":"Garantía","a":"7 años","b":"Hasta 15 años","win":"b"}],"fromSeconds":627.98,"durationInSeconds":6},{"kind":"verdict","verdict":"buy","sub":"Ciudad + venderlo antes de 7 años","fromSeconds":637.64,"durationInSeconds":2.2},{"kind":"verdict","verdict":"buy","sub":"De un año, con libro y garantía viva","fromSeconds":647.94,"durationInSeconds":2.2},{"kind":"verdict","verdict":"wait","sub":"Pruébalo con la batería vacía en cuesta","fromSeconds":656.37,"durationInSeconds":2.2},{"kind":"verdict","verdict":"avoid","sub":"Más allá de la garantía, una incógnita","fromSeconds":665.16,"durationInSeconds":2.2},{"kind":"verdict","verdict":"avoid","sub":"Sin garantía, la ganga es trampa","fromSeconds":674.52,"durationInSeconds":2.2},{"kind":"impact","text":"De un año · garantía viva · *vender antes de 7*","fromSeconds":701.76,"durationInSeconds":3},{"kind":"comment","question":"¿Cuántos km lleva tu ZS híbrido? ¿MG ZS o Dacia Duster?","fromSeconds":706.1,"durationInSeconds":4}],
  theme: {"seed":"mgzs-2027","accent":"rojo"},
};
