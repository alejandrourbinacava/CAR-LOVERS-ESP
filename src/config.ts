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
  totalDurationInSeconds: 784.25,
  shots: [
  { clipSrc: "assets/shots-frfroid/shot-9fbe74fafa.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-115de42bb8.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-e04138f01c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-648f917cb8.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-4e94f4d679.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-2330966715.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-750ae1a633.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-61d34d8d2c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-89b1f4eeb5.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-9844b6f01d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-948b863cb1.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-5dbd98eddf.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-0bae4d8c7a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-cd1e5a7413.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-93957e4c8f.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-7354c8c165.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frfroid/shot-ae32911c84.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-8701362b4f.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-808c8fa15f.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ad2d8eecc1.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-75c42fc9a0.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-17093097fd.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-82bb08e064.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-e07c0899b2.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ce12de04bd.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-a3c79d5fa1.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-bb23709f29.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-1bf0420e36.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-32f27859fc.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-1fec98b1fa.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-e0be028eb4.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-9d95885637.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-c320a06fc9.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ceab3a3c82.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-cdbbf1d34c.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-2550c545fa.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-617f6218c1.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-06bdefac6e.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-f1a18473ab.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6845c303ca.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-73ff402692.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-8138924606.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-0a479b2c8c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-46315e1182.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-30c1cef5b1.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-98366b7726.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-b2eff8b79e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-aefdb4a330.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-169d06d3b5.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-52924dc7a4.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-af8a29ad01.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-a15df12e24.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-23cd771407.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-f8a46fcc97.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-7a77c1c1af.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6e7ef1905d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-53f88b327c.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-51dd10218c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-81ced1a3f9.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-0081d6f91e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-e73be7b5ee.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-bc4d7875ba.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-05287ab9fd.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-44153199bf.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-0a588bcd96.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ca9b595e4f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-f67e8b359f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-de939b567b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-4a565efecb.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6e66af9de2.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ab1c22cb05.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-e15f4b58eb.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-cb26500d49.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ed30ed50f6.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-80af1d287f.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-0e551f5775.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-91607b6fc5.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-f5db1cb36e.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-bbab8bf780.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ed19393c72.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-5bec6bba34.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-4e4c33e41a.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-83055527b3.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-8b60a00935.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-33a836f970.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-3b20fc083d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-77efeb99ee.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-c171f435b5.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-286dd2987a.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-dfbe41148e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-4702b04593.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-223236df06.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6602752c2d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-f71551e030.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-eff09ffce4.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d3bafcf3b2.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d5c706d474.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-4ca75fa9d6.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-264e7b216e.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-aa9bfa1c0b.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d450952281.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-5b23dd113d.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-3cbf8e6554.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-9174b482bb.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d0fdc45fee.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ebf031b803.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-42279b63d8.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-25b2fa48ed.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-5a3f04d6ae.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-8c595ce867.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-bcaf691655.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-5f9ba3dc3a.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-f1c38eca67.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-894cbdc1e8.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ae8eb71bf4.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-12bd310445.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-1eee0207b8.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-fd9b9e489b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-69b129f118.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-7b72ea8568.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-3d005ce187.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-fd968196ca.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-67bc25baab.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-99c778e215.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-b7c9fb8270.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-0a8cbbd57a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-7d6f2265eb.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d97f38852f.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-4b4ad5d57b.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-7df5738a41.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-dd185fa300.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-3b7cf8145b.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d2f27e9efb.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-01f0e2081e.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-0bba812d2d.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-2b3cd62cba.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-98494904c7.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-a0cf85d79e.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-b70b4fa063.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-e0b1001d3c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-346ecabbc3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-5f16891f85.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ff9558e848.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-759a3c3267.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-eae6fe3d9e.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-8c55b18afc.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-e6a030e67e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-dd9f09ace9.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-98132c58d8.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-01f8cd9d9e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-92742df34b.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-226969427f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6f5598d93d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-8a6e4aa091.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-be739bc5ba.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-12cd745e50.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-afa48498ec.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-bd8c297937.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-2c4e3bd587.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ad5c2cee31.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-da9d0039c1.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-4fa5dca05f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-181555aa4c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6a0c455f67.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6745a895a2.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d1785399c0.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-fbe1017dd7.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-bd8a0975cd.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ee4b111b69.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-47e76d82d7.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-018705a94e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-5a13c5453d.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-c597f0cb07.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-a62387db39.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-dd36d736fa.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-a9af40f5cc.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-7abc29d79e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-d5871ff3fd.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-2bcec67748.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-788cd15d0e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-12e7e03cd0.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-2f1fba441b.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-fd096a0ca6.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-82c1e8edc9.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-59133764a6.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-1e25722f23.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-75a3a383f3.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-0da6346804.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-66fd9866bc.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-95d8efcccc.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-697225c9de.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-ff0633eaa9.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-7218ed4b86.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-06751b6785.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-6e23dc95ff.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-4ca3ad59b3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-acf5376f04.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frfroid/shot-7279488f25.mp4", durationInSeconds: 4.25, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false }
  ],
  overlays: [
  { kind: "caption", text: "UNE HUILE ÉPAISSE COMME DU MIEL", fromSeconds: 5.73, durationInSeconds: 2.5 },
  { kind: "stat", value: "× 2,5", sub: "D'ÉNERGIE DEMANDÉE AU DÉMARRAGE · MOTEUR FROID", fromSeconds: 8.38, durationInSeconds: 2.8 },
  { kind: "caption", text: "N° 1 : LA PREMIÈRE CAUSE DE PANNE", fromSeconds: 51.42, durationInSeconds: 2.5 },
  { kind: "caption", text: "FISSURÉ = REMPLACEMENT + CAMÉRA À RECALIBRER", fromSeconds: 82.27, durationInSeconds: 2.5 },
  { kind: "stat", value: "10 min", sub: "AU RALENTI DANS L'ALLÉE · LE GESTE LE PLUS RÉPANDU", fromSeconds: 133.24, durationInSeconds: 2.8 },
  { kind: "stat", value: "135 €", sub: "CONTRAVENTION DE 4E CLASSE", fromSeconds: 172.04, durationInSeconds: 2.8 },
  { kind: "caption", text: "DÉMARRER · QUELQUES SECONDES · PARTIR DOUCEMENT", fromSeconds: 176.06, durationInSeconds: 2.5 },
  { kind: "caption", text: "UN DÉMARREUR AVALE PLUSIEURS CENTAINES D'AMPÈRES", fromSeconds: 201.65, durationInSeconds: 2.5 },
  { kind: "caption", text: "EN DESSOUS : LA PARAFFINE BOUCHE LE FILTRE À GAZOLE", fromSeconds: 305, durationInSeconds: 2.5 },
  { kind: "stat", value: "100 000 tr/min", sub: "ET PLUS · TURBO DU 2.0 TDI SUR UN FILM D'HUILE", fromSeconds: 340.72, durationInSeconds: 2.8 },
  { kind: "stat", value: "< 2 500 tr/min", sub: "LES PREMIERS KILOMÈTRES", fromSeconds: 362.06, durationInSeconds: 2.8 },
  { kind: "stat", value: "4 km", sub: "L'HUILE N'A JAMAIS LE TEMPS DE CHAUFFER", fromSeconds: 439.4, durationInSeconds: 2.8 },
  { kind: "stat", value: "15 min et +", sub: "À RÉGIME SOUTENU POUR RÉGÉNÉRER", fromSeconds: 511.58, durationInSeconds: 2.8 },
  { kind: "stat", value: "+ de 1 000 €", sub: "POUR REMPLACER UN FAP COLMATÉ", fromSeconds: 524.73, durationInSeconds: 2.8 },
  { kind: "caption", text: "12 V VIDE = PAS DE « READY » · VOITURE MORTE", fromSeconds: 591.17, durationInSeconds: 2.5 },
  { kind: "stat", value: "−35 %", sub: "DE PERFORMANCES QUAND LA TEMPÉRATURE CHUTE · CTEK", fromSeconds: 662.22, durationInSeconds: 2.8 },
  { kind: "caption", text: "DÉMARREUR PLUS LENT · STOP AND START QUI NE COUPE PLUS", fromSeconds: 696.16, durationInSeconds: 2.5 },
  { kind: "stat", value: "5 à 6 ans", sub: "DURÉE DE VIE MOYENNE D'UNE BATTERIE · ADAC", fromSeconds: 709.05, durationInSeconds: 2.8 },
  { kind: "hook", text: "ABONNEZ-VOUS\nCAR LOVERS FRANÇAIS", fromSeconds: 777.2, durationInSeconds: 2.6 }
  ],
  pins: [

  ],
  tags: [{"code":"ESSAIS COURTS","name":"5 à 10 s, puis 30 s de pause","verdict":"yes","fromSeconds":219.38,"durationInSeconds":21.34},{"code":"ESSENCE DANS LE GAZOLE","name":"Abîme la pompe et les injecteurs","verdict":"no","fromSeconds":317.55,"durationInSeconds":7.51},{"code":"BATTERIE CLASSIQUE + STOP AND START","name":"Morte au bout de quelques mois","verdict":"no","fromSeconds":692.75,"durationInSeconds":3.21},{"code":"TEST DE BATTERIE","name":"Avant l'hiver · durée de vie 5 à 6 ans","verdict":"yes","fromSeconds":705.98,"durationInSeconds":15.07}],
  chapters: [{"label":"Moins dix degrés","fromSeconds":0.69},{"label":"L'eau chaude","fromSeconds":60.46},{"label":"Chauffer à l'arrêt","fromSeconds":127.04},{"label":"Le démarreur","fromSeconds":188.28},{"label":"Le préchauffage diesel","fromSeconds":240.93},{"label":"Les tours à froid","fromSeconds":325.26},{"label":"Le PureTech","fromSeconds":404.5},{"label":"Le FAP et l'AdBlue","fromSeconds":486.23},{"label":"Les hybrides","fromSeconds":558.19},{"label":"La batterie","fromSeconds":627.75},{"label":"Ce que je ferais","fromSeconds":721.25}],
  fx: true,
  cards: [{"name":"Peugeot 208","lines":["! Courroie qui baigne dans l'huile","- Pire ennemi : les petits trajets"],"cut":"assets/cut/img-peugeot-208-ii-facelift.png","side":"left","mode":"spec","sub":"2E GÉNÉRATION · 1.2 PURETECH TURBO","fromSeconds":418.78,"durationInSeconds":5.5},{"name":"Toyota Yaris","lines":["+ Pas de démarreur classique","! Petite batterie 12 volts"],"cut":"assets/cut/img-toyota-yaris-hybrid-2020.png","side":"right","mode":"spec","sub":"HYBRIDE · 4E GÉNÉRATION","fromSeconds":571.57,"durationInSeconds":5.5}],
  lang: "fr",
  badges: [{"rank":"4","label":"Peugeot 208","fromSeconds":418.38,"durationInSeconds":67.85},{"rank":"2","label":"Toyota Yaris","fromSeconds":571.17,"durationInSeconds":56.58}],
  kit: [{"kind":"impact","text":"*−10 °C* | ce matin","fromSeconds":0.69,"durationInSeconds":3},{"kind":"chip","text":"Huile figée : le démarreur force","tone":"warn","fromSeconds":4.68,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Les *pires* | gestes","fromSeconds":11.57,"durationInSeconds":3},{"kind":"introgrid","kicker":"MOTEUR PAR MOTEUR","title":"*9* erreurs par grand froid","items":[{"rank":"1","name":"1.5 dCi · Renault, Dacia"},{"rank":"2","name":"1.2 PureTech · Peugeot, Citroën"},{"rank":"3","name":"1.5 BlueHDi"},{"rank":"4","name":"2.0 TDI · Volkswagen"},{"rank":"5","name":"Hybrides Toyota"}],"fromSeconds":14.67,"durationInSeconds":7},{"kind":"chip","text":"BlueHDi, TDI et hybrides Toyota","tone":"info","fromSeconds":27.46,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Un geste à 135 € d'amende","tone":"bad","fromSeconds":36.64,"durationInSeconds":3.5},{"kind":"chip","text":"Une pièce qui baigne dans l'huile","tone":"bad","fromSeconds":43.21,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Source : le plus grand automobile-club européen","tone":"info","fromSeconds":54.56,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"rankslam","rank":"9","name":"L'eau chaude sur le pare-brise","sub":"PARE-BRISE · ESSUIE-GLACES","label":"NUMÉRO","fromSeconds":60.46,"durationInSeconds":2.5},{"kind":"chip","text":"Pare-brise blanc, vous êtes en retard","tone":"info","fromSeconds":64.54,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"L'eau chaude : mauvais réflexe","tone":"bad","fromSeconds":68.66,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Verre à *−5 °C* ≠ eau à *60 °C*","fromSeconds":73.08,"durationInSeconds":3},{"kind":"chip","text":"Un impact de gravillon : la fissure part de là","tone":"bad","fromSeconds":77.22,"durationInSeconds":3.5},{"kind":"chip","text":"Caméra d'aide à la conduite à recalibrer","tone":"warn","fromSeconds":85.93,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Piège n° 2 | les *essuie-glaces*","fromSeconds":90.72,"durationInSeconds":3},{"kind":"chip","text":"La nuit, les balais gèlent collés","tone":"warn","fromSeconds":94.45,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Moteur d'essuie-glace qui force","tone":"bad","fromSeconds":100.9,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"introgrid","kicker":"CE QU'IL FAUT FAIRE","title":"Le *bon* réflexe","items":[{"rank":"1","name":"La veille : balais relevés"},{"rank":"2","name":"Bâche sur le pare-brise"},{"rank":"3","name":"Essuie-glace auto coupé"},{"rank":"4","name":"Grattoir ou dégivrant"}],"fromSeconds":109.62,"durationInSeconds":6},{"kind":"chip","text":"Grattoir plastique ou bombe dégivrante","tone":"good","fromSeconds":121.14,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"rankslam","rank":"8","name":"Chauffer le moteur à l'arrêt","sub":"INUTILE ET INTERDIT","label":"NUMÉRO","fromSeconds":127.04,"durationInSeconds":2.5},{"kind":"doc","source":"ADEME","title":"Écoconduite par temps froid","lines":["Faire chauffer le moteur à l'arrêt :","[[il ne sert à rien]]","Au ralenti, il chauffe très lentement"],"footer":"Agence de la transition écologique","label":"SOURCE","fromSeconds":139.06,"durationInSeconds":7},{"kind":"impact","text":"Et c'est | *interdit*","fromSeconds":153.57,"durationInSeconds":3},{"kind":"doc","source":"ARRÊTÉ DE 1963 · COUR DE CASSATION 2022","title":"Véhicule en stationnement","lines":["Moteur coupé, sauf nécessité","Mise en route à froid : exception","Dégivrer un quart d'heure : [[pas une exception]]"],"footer":"On peut être verbalisé","label":"SOURCE","fromSeconds":156.67,"durationInSeconds":8},{"kind":"chip","text":"Pression d'huile d'abord, puis rouler","tone":"good","fromSeconds":177.47,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Les 5 premiers km à allure modérée","tone":"good","fromSeconds":183.04,"durationInSeconds":3.5},{"kind":"rankslam","rank":"7","name":"S'acharner sur le démarreur","sub":"BOBINAGE · BATTERIE","label":"NUMÉRO","fromSeconds":188.28,"durationInSeconds":2.5},{"kind":"chip","text":"Le moteur tousse et ne prend pas","tone":"warn","fromSeconds":191.97,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"5 s… 10… 15… | *20 s*","fromSeconds":196.42,"durationInSeconds":3},{"kind":"chip","text":"Long essai = bobinage qui surchauffe","tone":"bad","fromSeconds":207.3,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"verdict","verdict":"avoid","text":"PLUS RIEN","sub":"Au troisième essai, la batterie est vide","label":"VERDICT","fromSeconds":213.06,"durationInSeconds":2.2},{"kind":"summary","title":"La bonne méthode","columns":["","ÉTAPE","DURÉE","",""],"rows":[{"name":"Essai","a":"5 à 10 s maximum"},{"name":"Pause","a":"30 s minimum"},{"name":"Après 3 essais","a":"On arrête"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"ÉVITER"},"fromSeconds":216.58,"durationInSeconds":8},{"kind":"chip","text":"Coupez phares et chauffage avant","tone":"good","fromSeconds":228.08,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"verdict","verdict":"buy","text":"UN BOOSTER","sub":"Bien moins cher qu'un démarreur neuf","label":"VERDICT","fromSeconds":236.6,"durationInSeconds":2.2},{"kind":"rankslam","rank":"6","name":"Diesel : le préchauffage","sub":"1.5 DCI · 2.0 TDI","label":"NUMÉRO","fromSeconds":240.93,"durationInSeconds":2.5},{"kind":"chip","text":"Dacia Duster, Renault Clio 1.5 dCi","tone":"info","fromSeconds":247.07,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Voyant orange en spirale = préchauffage","tone":"warn","fromSeconds":255.72,"durationInSeconds":3.5},{"kind":"impact","text":"Pas d'étincelle | la *chaleur* de la compression","fromSeconds":261.85,"durationInSeconds":3},{"kind":"chip","text":"Les bougies réchauffent la chambre","tone":"info","fromSeconds":267.34,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Erreur : tourner la clé sans attendre","tone":"bad","fromSeconds":271.81,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Démarrage long, batterie qui souffre","tone":"bad","fromSeconds":277.5,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Tous les matins ? Une bougie de préchauffage morte","tone":"warn","fromSeconds":282.15,"durationInSeconds":3.5},{"kind":"verdict","verdict":"wait","sub":"Contact · la spirale s'éteint · on démarre","label":"VERDICT","text":"ATTENDRE","fromSeconds":285.76,"durationInSeconds":2.2},{"kind":"chip","text":"Spirale éteinte, puis démarrage","tone":"good","fromSeconds":289.64,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"summary","title":"Gazole : jusqu'où il tient","columns":["","GAZOLE","FILTRABLE JUSQU'À","",""],"rows":[{"name":"Hiver · 1er nov. – 31 mars","a":"−15 °C"},{"name":"Grand froid","a":"−20 °C"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"ÉVITER"},"fromSeconds":296.85,"durationInSeconds":8},{"kind":"verdict","verdict":"avoid","text":"JAMAIS","sub":"D'essence dans un diesel moderne : pompe et injecteurs","label":"VERDICT","fromSeconds":315.55,"durationInSeconds":2.2},{"kind":"rankslam","rank":"5","name":"Les tours à froid","sub":"TURBO · HUILE","label":"NUMÉRO","fromSeconds":325.26,"durationInSeconds":2.5},{"kind":"chip","text":"Pas de pied au plancher","tone":"bad","fromSeconds":328.51,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"L'huile arrive lentement au turbo","tone":"warn","fromSeconds":337.25,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Paliers du turbo usés prématurément","tone":"bad","fromSeconds":346.98,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Eau chaude ≠ huile chaude","fromSeconds":354.18,"durationInSeconds":3},{"kind":"chip","text":"Pas de pleine charge ni sous-régime","tone":"good","fromSeconds":365.83,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Conduite souple jusqu'au moteur chaud","tone":"good","fromSeconds":369.89,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Chiffre avant W = tenue au froid","tone":"info","fromSeconds":376.3,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"summary","title":"Le chiffre avant le W","columns":["","HUILE","DÉMARRAGE TESTÉ À","",""],"rows":[{"name":"0W","a":"−35 °C"},{"name":"5W","a":"−30 °C"},{"name":"10W","a":"−25 °C"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"ÉVITER"},"fromSeconds":380.72,"durationInSeconds":9},{"kind":"chip","text":"Viscosité et norme : celles du carnet d'entretien","tone":"good","fromSeconds":391.91,"durationInSeconds":3.5},{"kind":"chip","text":"PureTech : norme Stellantis obligatoire","tone":"warn","fromSeconds":399.86,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"rankslam","rank":"4","name":"Le PureTech et les petits trajets","sub":"1.2 PURETECH TURBO","label":"NUMÉRO","fromSeconds":404.5,"durationInSeconds":2.5},{"kind":"introgrid","kicker":"1.2 PURETECH TURBO","title":"Des *centaines de milliers*","items":[{"rank":"1","name":"Peugeot 208"},{"rank":"2","name":"Peugeot 2008"},{"rank":"3","name":"Citroën C3"},{"rank":"4","name":"Opel Corsa"}],"fromSeconds":408.27,"durationInSeconds":5},{"kind":"chip","text":"Moteur 1.2 PureTech turbo","tone":"info","fromSeconds":415.84,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"La courroie | *humide*","fromSeconds":424.01,"durationInSeconds":3},{"kind":"chip","text":"1 · L'essence finit dans l'huile","tone":"warn","pos":"bottom","fromSeconds":434.96,"durationInSeconds":3.5},{"kind":"chip","text":"2 · L'huile se dilue","tone":"warn","pos":"bottom","fromSeconds":445.93,"durationInSeconds":3.5},{"kind":"chip","text":"3 · La courroie se délite","tone":"bad","pos":"bottom","fromSeconds":447.01,"durationInSeconds":3.5},{"kind":"chip","text":"4 · La crépine se bouche","tone":"bad","pos":"bottom","fromSeconds":450.76,"durationInSeconds":3.5},{"kind":"impact","text":"Pression d'huile | en *chute*","fromSeconds":453.9,"durationInSeconds":3},{"kind":"chip","text":"Niveau qui monte = huile diluée","tone":"warn","fromSeconds":462.4,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Petits trajets : vidanges rapprochées","tone":"good","fromSeconds":468.19,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"doc","source":"STELLANTIS · RAPPELS","title":"Courroie du 1.2 PureTech","lines":["Calendrier de remplacement","[[modifié lors des rappels]]","Il dépend de l'année du moteur"],"label":"SOURCE","fromSeconds":476.13,"durationInSeconds":6},{"kind":"rankslam","rank":"3","name":"Le FAP et l'AdBlue","sub":"DIESELS RÉCENTS","label":"NUMÉRO","fromSeconds":486.23,"durationInSeconds":2.5},{"kind":"vs","title":"DIESEL · FILTRE À PARTICULES","a":{"name":"Peugeot 3008","cut":"assets/cut/img-peugeot-3008-2018.png"},"b":{"name":"Dacia Duster","cut":"assets/cut/img-dacia-duster-2018.png"},"rows":[{"label":"Moteur","a":"1.5 BlueHDi","b":"1.5 dCi"},{"label":"FAP","a":"Oui","b":"Oui"}],"fromSeconds":492.08,"durationInSeconds":6},{"kind":"chip","text":"Filtre à particules : le FAP","tone":"info","fromSeconds":500.06,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Brûler la suie | la *régénération*","fromSeconds":505.3,"durationInSeconds":3},{"kind":"chip","text":"Trajets de 5 km : pas de régénération","tone":"bad","fromSeconds":514.99,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"La suie s'accumule, voyant allumé","tone":"warn","fromSeconds":522.11,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"verdict","verdict":"buy","text":"VOIE RAPIDE","sub":"20 à 30 minutes, régulièrement","label":"VERDICT","fromSeconds":532.28,"durationInSeconds":2.2},{"kind":"impact","text":"L'AdBlue gèle | vers *−11 °C*","fromSeconds":540.24,"durationInSeconds":3},{"kind":"chip","text":"Pas de bidon entamé dans le coffre tout l'hiver","tone":"bad","fromSeconds":550.08,"durationInSeconds":3.5},{"kind":"rankslam","rank":"2","name":"La petite batterie des hybrides","sub":"TOYOTA HYBRIDE","label":"NUMÉRO","fromSeconds":558.19,"durationInSeconds":2.5},{"kind":"introgrid","kicker":"TOYOTA HYBRIDE","title":"Clouée sur place, *batterie pleine*","items":[{"rank":"1","name":"Yaris"},{"rank":"2","name":"Yaris Cross"},{"rank":"3","name":"C-HR"},{"rank":"4","name":"Corolla"}],"fromSeconds":567.01,"durationInSeconds":4.5},{"kind":"chip","text":"La haute tension lance le thermique","tone":"info","fromSeconds":577.02,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Le point faible | la *12 volts*","fromSeconds":583.2,"durationInSeconds":3},{"kind":"chip","text":"La 12 V ferme le gros relais","tone":"info","fromSeconds":589.04,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Voiture morte, batterie hybride pleine","tone":"bad","fromSeconds":594.76,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Une 12 V plus petite que d'habitude","tone":"warn","fromSeconds":599.12,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Alarme et modules la vident au repos","tone":"bad","fromSeconds":603.91,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"summary","title":"Hybride : la routine d'hiver","columns":["","QUOI","QUAND","",""],"rows":[{"name":"Rouler en « READY »","a":"30 min par semaine"},{"name":"Tester la 12 V","a":"Avant l'hiver, si + de 5 ans"},{"name":"Lire le manuel","a":"Où brancher les câbles"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"ÉVITER"},"fromSeconds":610.92,"durationInSeconds":9},{"kind":"chip","text":"Repérez où brancher les câbles","tone":"good","fromSeconds":622.73,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"rankslam","rank":"1","name":"Attendre la panne de batterie","sub":"LA PREMIÈRE CAUSE DE PANNE","label":"NUMÉRO","fromSeconds":627.75,"durationInSeconds":2.5},{"kind":"doc","source":"ADAC · STATISTIQUE DES PANNES","title":"Année 2025","lines":["Première cause de panne :","[[batterie de démarrage : 45,4 %]]","Problèmes de moteur : 21,8 %"],"footer":"Allemagne","label":"SOURCE","fromSeconds":636.27,"durationInSeconds":7},{"kind":"delta","title":"Part des interventions (%)","a":{"label":"Moteur","value":21.8},"b":{"label":"Batterie","value":45.4},"delta":"≈ 1 sur 2","goodIsUp":false,"locale":"fr-FR","source":"ADAC · ANNÉE 2025","fromSeconds":650.66,"durationInSeconds":4},{"kind":"chip","text":"Gel : moins de courant disponible","tone":"warn","fromSeconds":656.74,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Moins de force, plus de demande","tone":"bad","fromSeconds":669.1,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Octobre : ça passe | *−5 °C* : ça lâche","fromSeconds":673.52,"durationInSeconds":3},{"kind":"chip","text":"Stop and start : batterie EFB ou AGM","tone":"info","pos":"topleft","fromSeconds":678.8,"durationInSeconds":3.5},{"kind":"verdict","verdict":"avoid","sub":"Une batterie classique à la place d'une EFB ou AGM","label":"VERDICT","text":"ÉVITER","fromSeconds":689.95,"durationInSeconds":2.2},{"kind":"chip","text":"Morte en quelques mois","tone":"bad","fromSeconds":693.64,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Signe d'alerte : démarreur paresseux","tone":"warn","fromSeconds":698.69,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Test rapide : Norauto, Feu Vert, Speedy","tone":"good","fromSeconds":705.66,"durationInSeconds":3.5},{"kind":"chip","text":"À cet âge, anticipez le remplacement","tone":"good","fromSeconds":712.75,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Un chargeur de maintien branché la nuit","tone":"good","fromSeconds":717.82,"durationInSeconds":3.5},{"kind":"introgrid","kicker":"ON RÉCAPITULE","title":"Les *9 erreurs*","items":[{"rank":"9","name":"Eau chaude sur le pare-brise"},{"rank":"8","name":"Chauffer à l'arrêt"},{"rank":"7","name":"Forcer le démarreur"},{"rank":"6","name":"Oublier le préchauffage"},{"rank":"5","name":"Hauts régimes à froid"},{"rank":"4","name":"PureTech et petits trajets"},{"rank":"3","name":"FAP jamais régénéré"},{"rank":"2","name":"Petite batterie des hybrides"},{"rank":"1","name":"Batterie jamais testée"}],"fromSeconds":723.42,"durationInSeconds":9},{"kind":"summary","title":"Cette semaine","columns":["","À FAIRE","DÉTAIL","",""],"rows":[{"name":"Test de batterie","a":"5 minutes"},{"name":"Niveau d'huile","a":"Surtout sur un PureTech"},{"name":"Grattoir + dégivrant","a":"Dans la portière"},{"name":"Booster","a":"Dans le coffre"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"ÉVITER"},"fromSeconds":742.31,"durationInSeconds":10},{"kind":"chip","text":"Booster prêt dans le coffre","tone":"good","fromSeconds":754.64,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Loi Montagne : du 1er novembre au 31 mars","tone":"info","fromSeconds":759.13,"durationInSeconds":3.5},{"kind":"comment","question":"Votre record de froid sans démarrage ? Et c'était quelle voiture ?","label":"À VOUS","placeholder":"Ajouter un commentaire…","buttons":["Annuler","Commenter"],"fromSeconds":765.3,"durationInSeconds":4},{"kind":"chip","text":"Des chiffres, pas des légendes","tone":"info","fromSeconds":779.88,"durationInSeconds":3.5,"pos":"bottom"}],
  theme: {"seed":"frfroid-2027","accent":"#60A5FA","font":"montserrat","transitions":["glitch","punch"]},
};
