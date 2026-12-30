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
  totalDurationInSeconds: 777.12,
  shots: [
  { clipSrc: "assets/shots-frpneus/shot-6fadc43fac.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-14df354e72.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-1ae4442a2b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-ee10591332.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-5bf621a76d.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-a78a1b158d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-6a79b33df8.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-2611c3008d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-ab4b92e1e9.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-37cfc983e0.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-0064bd5da3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-62bf01099e.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-83fb3a1973.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-21ac5596f7.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-6159402d16.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: true },
  { clipSrc: "assets/shots-frpneus/shot-8848dea573.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d399d470eb.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f2250f18ee.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-1c7e1b53ee.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-090a8b5267.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-52733d6272.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-16cb429785.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-49e51b4af4.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-ca452d1f12.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-8fe76cfa30.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b80ff81584.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-2b12303c2c.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-dd9e4cf0a8.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-8cb278a1f5.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-93cd7b329d.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f7609c5abb.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-05e595f74f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-704f457c01.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-8b012f47ca.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-307820e2a2.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-0a6722f16f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-71b7ab6240.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-73a8efd690.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-09f329a8b9.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-5034195f37.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-0f5c40349c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-07c1752901.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-fedd096fda.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-5031ccc123.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-6d8684f8c5.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-6773271f03.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-acaa51d24a.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-92830bf24d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-c67e432166.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-91f7b518a5.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-49395b741c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-8c449ffab0.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d839653271.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-1bd0147d8c.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-fc1dede025.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-805e0321ee.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-00339f9711.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-c354ee1c67.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-630a0a3711.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-7ec9c47497.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-62b7a7229f.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-bcac2307a9.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-a41d4d7fd4.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-1b04d87c12.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-95dfb22015.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f46c883f81.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-31859033ab.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-1cbd7ff67b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-ebad9f43a1.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f84b38444d.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-1bf2680942.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-458a38cbb8.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f4aca9a21f.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-dda441a51c.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-15577c1bf7.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d33e3da0a2.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-9dfb706311.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-123da1e5c4.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-919790c416.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-c31d27914a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-45e0b1cf51.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d1639e6d27.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-46a34cfd15.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-83585110d4.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-63d0e45c40.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-24a4f1b140.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f345224077.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f80dd0b267.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-fcc25ced64.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-8561c7d003.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b296220fdb.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-cdb5e811b7.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-3a2b416f9d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-3ed636aea1.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-055fce9fa7.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-667ae76343.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-332059dc70.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-463afd5058.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-60bea3de34.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-e25950afe5.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-82d85ead6e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-ebcb4a85dc.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-ca547db8b7.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-7528f09150.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-cc3d742599.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-9df27e6da3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-dc3d7b0be9.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-4868360eec.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-bb4ad9be7d.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-0a836a3340.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d914a475cb.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b596f4d051.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-6ae1377dfd.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-a3592e259c.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f10bdf747d.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-27941b66f2.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b9348218cc.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-c9cda53afb.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-3fd88e2383.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f5444785b0.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d5b17bed72.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b29b614f0a.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-aa1765f593.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d9a9724a7e.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-2b913a1b78.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-922d91ee86.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-8057b6ffd1.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d803fca70f.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-a48a641a23.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-231197359a.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-535efa3155.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-c867ac68df.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-7808b5228d.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-ff62699d69.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f80b6869b9.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-820544f5db.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-60753a4ebb.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-2d8d09b8ae.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d073aa3c3a.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-670b003370.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-3538ec7a08.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-2c775b68c4.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-48f2e09bc8.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-c234cc4f96.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-6c172b2eee.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-21090ae25c.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-cdff745b78.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-728a4ed20c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-135f6d8063.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-79d8403c81.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-7182a782d4.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-79ba9eff5e.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-e2ad19eb7c.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-05c97ff9aa.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d718f3cce5.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-c78a7cb5ee.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-48cb395f7e.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b3dd87734a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d36923b62d.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-f3d4353e05.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-cc70464c4e.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-534b146c05.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-9c7d9b9d5a.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-63b551b4f6.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-24037dabd5.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-975cae3bcc.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-14c6d8fa18.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-94a7c29e28.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-a5d54da466.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-3e84d6bd96.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-76cb4309c3.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-94242c9471.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-2b4922ed6b.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-1c37d36337.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-e541f11368.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-08458a3700.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-240720ed46.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-9135a44645.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b974c7a956.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-08521e0717.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-4522b7124b.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-ac777901d0.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-4b735c4466.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-38a16fcbba.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-e0f9247042.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-e1f39531fc.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-b726f0a86f.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-5f90933666.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-9bda47c743.mp4", durationInSeconds: 3.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-7f9a975a67.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-3d4c36e450.mp4", durationInSeconds: 4, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-0bd8716c50.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-dfc8778337.mp4", durationInSeconds: 5, startFromSeconds: 0, kenBurns: "in", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-4f191cdd85.mp4", durationInSeconds: 3, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-d3aa5a9071.mp4", durationInSeconds: 4.5, startFromSeconds: 0, kenBurns: "in", framed: false, isImage: false, sfx: false },
  { clipSrc: "assets/shots-frpneus/shot-87b74cdea1.mp4", durationInSeconds: 3.62, startFromSeconds: 0, kenBurns: "out", framed: true, isImage: false, sfx: false }
  ],
  overlays: [
  { kind: "caption", text: "À LA FIN : LA VRAIE FACTURE, EN EUROS", fromSeconds: 47.06, durationInSeconds: 2.5 },
  { kind: "caption", text: "LA BONNE VALEUR : CELLE DU CONSTRUCTEUR", fromSeconds: 67.24, durationInSeconds: 2.5 },
  { kind: "stat", value: "+0,2 bar", sub: "EN CHARGE MAXIMALE OU AVEC REMORQUE · RENAULT ET DACIA", fromSeconds: 199.7, durationInSeconds: 2.8 },
  { kind: "stat", value: "1 plein sur 5", sub: "SERT À FAIRE TOURNER LES PNEUS · MICHELIN", fromSeconds: 294.25, durationInSeconds: 2.8 },
  { kind: "stat", value: "1er nov. 2014", sub: "TPMS OBLIGATOIRE SUR LES VOITURES NEUVES · UE", fromSeconds: 386.67, durationInSeconds: 2.8 },
  { kind: "stat", value: "≈ 7 °C", sub: "EN DESSOUS, LA GOMME D'UN PNEU ÉTÉ DURCIT", fromSeconds: 453.65, durationInSeconds: 2.8 },
  { kind: "stat", value: "1er nov. → 31 mars", sub: "SAISON 2026-2027", fromSeconds: 480.18, durationInSeconds: 2.8 },
  { kind: "stat", value: "135 €", sub: "AMENDE · RISQUE D'IMMOBILISATION DU VÉHICULE", fromSeconds: 518.53, durationInSeconds: 2.8 },
  { kind: "caption", text: "20 MIN D'AUTOROUTE → CHIFFRE TROP HAUT → ON RETIRE DE L'AIR", fromSeconds: 557.5, durationInSeconds: 2.5 },
  { kind: "stat", value: "15-30 €", sub: "MANOMÈTRE NUMÉRIQUE · NORAUTO, FEU VERT, GRANDE SURFACE", fromSeconds: 573.83, durationInSeconds: 2.8 },
  { kind: "caption", text: "CHIFFRES D'EXEMPLE, PAS UNE MOYENNE OFFICIELLE", fromSeconds: 628.31, durationInSeconds: 2.5 },
  { kind: "stat", value: "≈ 30 €/an", sub: "CARBURANT · +2,4 % DE CONSOMMATION (ADEME)", fromSeconds: 647.91, durationInSeconds: 2.8 },
  { kind: "caption", text: "LE VRAI COÛT : LE FREINAGE SUR ROUTE FROIDE ET MOUILLÉE", fromSeconds: 704.1, durationInSeconds: 2.5 },
  { kind: "hook", text: "ABONNEZ-VOUS\nCAR LOVERS FRANÇAIS", fromSeconds: 768.13, durationInSeconds: 2.6 }
  ],
  pins: [

  ],
  tags: [{"code":"3PMSF · TROIS PICS + FLOCON","name":"Seul marquage hiver valable en zone Montagne","verdict":"yes","fromSeconds":502.12,"durationInSeconds":21.65},{"code":"AZOTE","name":"Pas nécessaire si vous contrôlez tous les mois","verdict":"no","fromSeconds":611.52,"durationInSeconds":9.96}],
  chapters: [{"label":"Le faux chiffre","fromSeconds":1.38},{"label":"La bonne pression","fromSeconds":53.61},{"label":"Fausse bonne idée","fromSeconds":111.39},{"label":"Le froid","fromSeconds":211.4},{"label":"La consommation","fromSeconds":277.79},{"label":"L'usure des pneus","fromSeconds":322.04},{"label":"Le voyant TPMS","fromSeconds":384.26},{"label":"La loi Montagne","fromSeconds":448.24},{"label":"Bien gonfler","fromSeconds":529.25},{"label":"La vraie facture","fromSeconds":621.68},{"label":"Ce que je ferais","fromSeconds":708.47}],
  fx: true,
  cards: [{"name":"Toyota Yaris","lines":["15″ · 2,3 avant · 2,2 arrière","17″ · 2,2 avant · 2,0 arrière"],"cut":"assets/cut/img-toyota-yaris-hybrid-2020.png","side":"right","mode":"spec","sub":"4E GÉNÉRATION · DEPUIS 2020","fromSeconds":8.07,"durationInSeconds":6.5},{"name":"Toyota RAV4","lines":["2,3 bars avant et arrière","En 17, 18 ou 19 pouces"],"cut":"assets/cut/img-toyota-rav4-hybrid-2019.png","side":"left","mode":"spec","sub":"5E GÉNÉRATION · HYBRIDE · DEPUIS 2019","fromSeconds":124.45,"durationInSeconds":6.5},{"name":"Peugeot 208","lines":["2,5 bars avant et arrière","! Jusqu'à 3 bars à l'arrière en charge"],"cut":"assets/cut/img-peugeot-e-208-2020b.png","side":"right","mode":"spec","sub":"2E GÉNÉRATION · JANTES 17″","fromSeconds":158.34,"durationInSeconds":6.5}],
  lang: "fr",
  badges: [{"rank":"","label":"Toyota Yaris","fromSeconds":7.47,"durationInSeconds":46.14},{"rank":"","label":"Toyota RAV4","fromSeconds":123.85,"durationInSeconds":33.89},{"rank":"","label":"Peugeot 208","fromSeconds":157.74,"durationInSeconds":53.66}],
  kit: [{"kind":"impact","text":"*2,2 bars* | pour tout le monde ?","fromSeconds":1.38,"durationInSeconds":3},{"kind":"chip","text":"Yaris 15″ : 2,3 bars devant","tone":"info","fromSeconds":7.69,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Même Yaris, 17″ : 2,2 / 2,0","tone":"warn","fromSeconds":12.41,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Même voiture | *trois chiffres*","fromSeconds":18.28,"durationInSeconds":3},{"kind":"introgrid","kicker":"AU PROGRAMME","title":"La *bonne* pression","items":[{"rank":"1","name":"Où la lire"},{"rank":"2","name":"Ce que le froid retire"},{"rank":"3","name":"Ce que ça coûte"}],"fromSeconds":21.38,"durationInSeconds":5},{"kind":"chip","text":"Le réglage oublié avant le ski","tone":"warn","fromSeconds":33.62,"durationInSeconds":3.5},{"kind":"chip","text":"Un voyant qui s'allume trop tard","tone":"warn","pos":"bottom","fromSeconds":37.54,"durationInSeconds":3.5},{"kind":"chip","text":"L'habitude qui fausse la mesure","tone":"bad","fromSeconds":42.48,"durationInSeconds":3.5},{"kind":"chip","text":"Des chiffres noir sur blanc","tone":"info","fromSeconds":49.42,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Oubliez le | *flanc du pneu*","fromSeconds":56.32,"durationInSeconds":3},{"kind":"chip","text":"Flanc = pression MAXIMALE du pneu","tone":"bad","fromSeconds":61.19,"durationInSeconds":3.5},{"kind":"chip","text":"La référence : le constructeur auto","tone":"good","fromSeconds":66.11,"durationInSeconds":3.5,"pos":"topleft"},{"kind":"chip","text":"Clio 5 · Sandero 3 : chant de porte ou montant","tone":"info","pos":"topleft","fromSeconds":74.86,"durationInSeconds":3.5},{"kind":"chip","text":"Golf 8 : dans la trappe à carburant","tone":"info","pos":"topleft","fromSeconds":81.94,"durationInSeconds":3.5},{"kind":"doc","source":"ÉTIQUETTE DE PRESSION","title":"Ce qu'on y lit","lines":["Dimension : 195/55 R16","Pression avant · pression arrière","[[Une ligne « voiture chargée »]]"],"footer":"4 ou 5 passagers, coffre plein ou remorque","label":"SOURCE","fromSeconds":90.12,"durationInSeconds":7},{"kind":"chip","text":"Deux lignes : à vide, chargée","tone":"info","fromSeconds":101.92,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Toujours | *à froid*","fromSeconds":108.46,"durationInSeconds":3},{"kind":"chip","text":"Grandes jantes, hybrides plus lourds","tone":"info","fromSeconds":115.28,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Selon le poids et la dimension","tone":"info","fromSeconds":119.44,"durationInSeconds":3.5,"pos":"topleft"},{"kind":"chip","text":"Toyota RAV4, 5e génération","tone":"info","fromSeconds":123.85,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"17, 18 ou 19″ : 2,3 bars","tone":"good","fromSeconds":133.84,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"verdict","verdict":"avoid","text":"EN DESSOUS","sub":"RAV4 à 2,2 au lieu de 2,3 bars","label":"VERDICT","fromSeconds":139.15,"durationInSeconds":2.2},{"kind":"summary","title":"Toyota : les chiffres officiels","columns":["","MODÈLE · JANTES","AVANT","ARRIÈRE",""],"rows":[{"name":"Yaris 15″","a":"2,3 bars","b":"2,2 bars"},{"name":"Yaris 16-17″","a":"2,2 bars","b":"2,0 bars"},{"name":"RAV4 17-19″","a":"2,3 bars","b":"2,3 bars"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"ÉVITER"},"fromSeconds":141.45,"durationInSeconds":8},{"kind":"chip","text":"Yaris 17″ à 2,2 derrière : trop","tone":"bad","pos":"bottom","fromSeconds":154.32,"durationInSeconds":3.5},{"kind":"chip","text":"208 BlueHDi et e-208","tone":"info","fromSeconds":162.37,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"2,5 bars avant et arrière","tone":"good","fromSeconds":166.7,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"delta","title":"Peugeot 208 en 17″ (bars)","a":{"label":"Par habitude","value":2.2},"b":{"label":"Tableau publié","value":2.5},"delta":"≈ 0,3 bar de moins","goodIsUp":true,"source":"TABLEAUX DE PRESSION PUBLIÉS","fromSeconds":175.97,"durationInSeconds":4},{"kind":"chip","text":"La dimension change la valeur","tone":"warn","fromSeconds":184.34,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Plus de pression devant","tone":"info","fromSeconds":194.02,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Départ au ski | *+0,2 bar*","fromSeconds":206.26,"durationInSeconds":3},{"kind":"chip","text":"Cinq à bord + coffre de toit","tone":"warn","fromSeconds":209.8,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Le froid | *vole des bars*","fromSeconds":213.84,"durationInSeconds":3},{"kind":"doc","source":"CONTINENTAL","title":"Pression et température","lines":["Pour chaque baisse de 10 °C :","[[−0,07 à −0,14 bar]]"],"footer":"Règle simple : ≈ 0,1 bar tous les 10 °C","label":"SOURCE","fromSeconds":220.93,"durationInSeconds":6},{"kind":"chip","text":"Gonflé à 2,3 bars, à 20 °C","tone":"info","pos":"topleft","fromSeconds":234.06,"durationInSeconds":3.5},{"kind":"delta","title":"Même pneu, sans fuite (bars)","a":{"label":"À 20 °C","value":2.3},"b":{"label":"À 0 °C","value":2.1},"delta":"−0,2 bar","goodIsUp":true,"source":"≈ 0,1 BAR TOUS LES 10 °C","fromSeconds":240.32,"durationInSeconds":4},{"kind":"chip","text":"Fuite naturelle : ≈ 0,1 bar par mois (Michelin)","tone":"warn","fromSeconds":251,"durationInSeconds":3.5},{"kind":"chip","text":"Fuite par le caoutchouc et la valve","tone":"info","fromSeconds":257.53,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"delta","title":"Froid + fuite (bars)","a":{"label":"Constructeur","value":2.3},"b":{"label":"En janvier","value":1.8},"delta":"−0,5 bar","goodIsUp":true,"source":"0,2 DE FROID + 0,3 DE FUITE","fromSeconds":264.17,"durationInSeconds":4},{"kind":"chip","text":"Garage chauffé : +0,2 bar (Michelin)","tone":"info","fromSeconds":273.97,"durationInSeconds":3.5},{"kind":"impact","text":"Il s'écrase | *à chaque tour*","fromSeconds":280.89,"durationInSeconds":3},{"kind":"chip","text":"Résistance au roulement en hausse","tone":"bad","fromSeconds":289.53,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"doc","source":"ADEME","title":"Sous-gonflage et consommation","lines":["−0,3 bar : +1,2 % de consommation","[[−0,5 bar : +2,4 %]]"],"footer":"Agence de la transition écologique","label":"SOURCE","fromSeconds":301.5,"durationInSeconds":7},{"kind":"chip","text":"−0,5 bar : +2,4 % de carburant","tone":"bad","fromSeconds":314,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Le cas d'un janvier ordinaire","tone":"warn","fromSeconds":318.4,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"impact","text":"Pas à la pompe | *dans la gomme*","fromSeconds":324.14,"durationInSeconds":3},{"kind":"chip","text":"Sous-gonflé : usure des deux épaules","tone":"warn","pos":"topleft","fromSeconds":329.26,"durationInSeconds":3.5},{"kind":"delta","title":"Durée de vie du pneu (km)","a":{"label":"Bien gonflé","value":40},"b":{"label":"−20 % de pression","value":32},"suffix":" 000","goodIsUp":true,"source":"MICHELIN","fromSeconds":336.7,"durationInSeconds":4},{"kind":"impact","text":"*8 000 km* | perdus","fromSeconds":345.92,"durationInSeconds":3},{"kind":"chip","text":"20 % de 2,3 = presque 0,5 bar","tone":"warn","fromSeconds":351.33,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"doc","source":"SÉCURITÉ ROUTIÈRE","title":"Le risque le plus grave","lines":["Longtemps sous-gonflé, le pneu chauffe","[[Il peut se disloquer brutalement]]","Surtout sur autoroute, chargé"],"label":"SOURCE","fromSeconds":355.36,"durationInSeconds":6},{"kind":"chip","text":"Risque de dislocation sur autoroute","tone":"bad","fromSeconds":362.92,"durationInSeconds":3.5,"pos":"topleft"},{"kind":"vs","title":"NI L'UN NI L'AUTRE","a":{"name":"Sous-gonflé"},"b":{"name":"Surgonflé"},"rows":[{"label":"Usure","a":"Les épaules","b":"Le centre"},{"label":"Risque","a":"Il chauffe","b":"Moins de gomme au sol"}],"fromSeconds":368.85,"durationInSeconds":6.5},{"kind":"verdict","verdict":"buy","text":"L'ÉTIQUETTE","sub":"Ni 2,2 par habitude, ni 3 bars par sécurité","label":"VERDICT","fromSeconds":379.31,"durationInSeconds":2.2},{"kind":"chip","text":"Voitures neuves de l'UE concernées","tone":"info","fromSeconds":390.32,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"TPMS : surveillance de la pression","tone":"info","fromSeconds":394.4,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"vs","title":"DEUX FAMILLES DE TPMS","a":{"name":"Direct"},"b":{"name":"Indirect"},"rows":[{"label":"Mesure","a":"Capteur sur chaque valve","b":"Vitesse des roues (ABS)"},{"label":"Après gonflage","a":"—","b":"Réinitialiser"}],"fromSeconds":400.06,"durationInSeconds":6.5},{"kind":"impact","text":"Le problème | *le seuil*","fromSeconds":409.98,"durationInSeconds":3},{"kind":"doc","source":"RÉGLEMENTATION","title":"Seuil d'alerte TPMS","lines":["Voyant quand un pneu a perdu","[[20 % de sa pression]]","dans les 10 minutes de conduite"],"label":"SOURCE","fromSeconds":413.08,"durationInSeconds":5.5},{"kind":"delta","title":"Quand le voyant s'allume (bars)","a":{"label":"Conseillé","value":2.3},"b":{"label":"Alerte","value":1.8},"delta":"−20 %","goodIsUp":true,"source":"SEUIL : 20 % DE PERTE","fromSeconds":422.63,"durationInSeconds":4},{"kind":"chip","text":"Système indirect : une étape en plus","tone":"info","fromSeconds":430.62,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Système indirect : réinitialiser après le gonflage","tone":"warn","fromSeconds":436.52,"durationInSeconds":3.5},{"kind":"impact","text":"Une alarme | *pas un contrôle*","fromSeconds":442.82,"durationInSeconds":3},{"kind":"chip","text":"Pneu hiver : gomme souple + lamelles","tone":"good","fromSeconds":459.6,"durationInSeconds":3.5},{"kind":"doc","source":"LOI MONTAGNE","title":"Équipement hiver obligatoire","lines":["Décret d'octobre 2020 · depuis l'hiver 2021","[[34 départements]] de massifs montagneux","Communes désignées par les préfets"],"footer":"Zones signalées par des panneaux","label":"SOURCE","fromSeconds":464.55,"durationInSeconds":7},{"kind":"chip","text":"Communes désignées par le préfet","tone":"info","fromSeconds":478.24,"durationInSeconds":3.5,"pos":"topleft"},{"kind":"vs","title":"DEUX OPTIONS","a":{"name":"Pneus hiver"},"b":{"name":"Chaînes ou chaussettes"},"rows":[{"label":"Combien","a":"4 pneus","b":"Au moins 2 roues motrices"}],"fromSeconds":490.12,"durationInSeconds":5.5},{"kind":"impact","text":"Seul le *3PMSF* | compte","fromSeconds":499.32,"durationInSeconds":3},{"kind":"verdict","verdict":"avoid","text":"M+S SEUL","sub":"Ne compte plus depuis le 1er novembre 2024","label":"VERDICT","fromSeconds":510.9,"durationInSeconds":2.2},{"kind":"chip","text":"4 saisons : symbole 3PMSF aussi","tone":"warn","pos":"bottom","fromSeconds":513.58,"durationInSeconds":3.5},{"kind":"chip","text":"Pneu hiver : pression du constructeur, pas moins","tone":"info","fromSeconds":523.97,"durationInSeconds":3.5},{"kind":"introgrid","kicker":"LA MÉTHODE","title":"*4* étapes","items":[{"rank":"1","name":"À froid"},{"rank":"2","name":"Votre manomètre"},{"rank":"3","name":"4 roues + secours"},{"rank":"4","name":"Une fois par mois"}],"fromSeconds":531.64,"durationInSeconds":4.5},{"kind":"chip","text":"1 · À froid : moins de 3 km","tone":"info","pos":"topleft","fromSeconds":536.37,"durationInSeconds":3.5},{"kind":"chip","text":"Après un long trajet : +0,3 bar, puis recontrôler","tone":"warn","fromSeconds":543.96,"durationInSeconds":3.5},{"kind":"verdict","verdict":"avoid","text":"NE DÉGONFLEZ PAS","sub":"Pneu chaud : c'est la chaleur qui fait monter la pression","label":"VERDICT","fromSeconds":551.61,"durationInSeconds":2.2},{"kind":"chip","text":"20 minutes d'autoroute : pneus chauds","tone":"warn","fromSeconds":560.46,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"2 · Gonfleur de station : précision inconnue","tone":"warn","pos":"topleft","fromSeconds":566.13,"durationInSeconds":3.5},{"kind":"chip","text":"Mesurer, gonfler, revérifier","tone":"good","fromSeconds":583.44,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"3 · 4 roues + la roue de secours","tone":"info","pos":"topleft","fromSeconds":589.03,"durationInSeconds":3.5},{"kind":"chip","text":"Remettez les bouchons de valve","tone":"warn","fromSeconds":591.57,"durationInSeconds":3.5},{"kind":"chip","text":"4 · Une fois par mois + avant un long trajet","tone":"info","pos":"topleft","fromSeconds":600.74,"durationInSeconds":3.5},{"kind":"chip","text":"Contrôle après chaque vague de froid","tone":"good","fromSeconds":605.08,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Azote : fuite plus lente","tone":"info","fromSeconds":612.5,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Azote : il fuit aussi et subit le froid","tone":"warn","pos":"bottom","fromSeconds":616.64,"durationInSeconds":3.5},{"kind":"impact","text":"Contrôle mensuel ? | *L'air suffit*","fromSeconds":618.7,"durationInSeconds":3},{"kind":"chip","text":"Calcul sur des hypothèses claires","tone":"info","fromSeconds":624.26,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"Exemple : Clio 5 ou 208","tone":"info","fromSeconds":632.2,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"doc","source":"HYPOTHÈSES D'EXEMPLE","title":"Citadine ou compacte","lines":["12 000 km par an","6 l/100 km · 1,75 € le litre","[[720 l ≈ 1 260 € de carburant]]"],"footer":"Clio 5 · Peugeot 208","label":"SOURCE","fromSeconds":636.6,"durationInSeconds":7.5},{"kind":"chip","text":"2,4 % de 1 260 € de carburant","tone":"info","fromSeconds":656.09,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"delta","title":"Coût des pneus par an (€)","a":{"label":"40 000 km","value":120},"b":{"label":"32 000 km","value":150},"delta":"+30 €","goodIsUp":false,"source":"TRAIN DE 4 PNEUS MONTÉS ≈ 400 €","fromSeconds":661.34,"durationInSeconds":5},{"kind":"chip","text":"32 000 km au lieu de 40 000","tone":"bad","fromSeconds":674.53,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"chip","text":"1,25 centime/km au lieu de 1","tone":"bad","fromSeconds":679.11,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"summary","title":"La vraie facture","columns":["","POSTE","PAR AN","",""],"rows":[{"name":"Carburant","a":"≈ 30 €"},{"name":"Pneus","a":"+30 €"},{"name":"Total","a":"≈ 60 €","verdict":"avoid"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"PERDUS"},"fromSeconds":685.99,"durationInSeconds":7},{"kind":"chip","text":"RAV4 · Duster : la note monte","tone":"warn","fromSeconds":692.19,"durationInSeconds":3.5},{"kind":"impact","text":"*60 €* | = un plein de citadine","fromSeconds":698.36,"durationInSeconds":3},{"kind":"summary","title":"À retenir","columns":["","POINT","À RETENIR","",""],"rows":[{"name":"La pression","a":"L'étiquette, pas le pneu"},{"name":"Le froid","a":"≈ 0,1 bar tous les 10 °C"},{"name":"La fuite","a":"≈ 0,1 bar par mois"},{"name":"Le TPMS","a":"Après 20 % de perte"},{"name":"La montagne","a":"3PMSF ou chaînes"}],"verdictLabels":{"buy":"ACHETER","wait":"ATTENDRE","avoid":"ÉVITER"},"fromSeconds":710.16,"durationInSeconds":14},{"kind":"introgrid","kicker":"CET HIVER","title":"Ce que *je ferais*","items":[{"rank":"1","name":"Photo de l'étiquette"},{"rank":"2","name":"Manomètre numérique"},{"rank":"3","name":"À froid, chaque mois"},{"rank":"4","name":"+0,2 bar avant le ski"}],"fromSeconds":738.83,"durationInSeconds":7},{"kind":"chip","text":"Premier week-end de chaque mois","tone":"good","fromSeconds":747.28,"durationInSeconds":3.5,"pos":"bottom"},{"kind":"comment","question":"À combien de bars sont vos pneus, et que dit votre étiquette ?","label":"À VOUS","placeholder":"Ajouter un commentaire…","buttons":["Annuler","Commenter"],"fromSeconds":754.17,"durationInSeconds":5},{"kind":"chip","text":"Conseils concrets chaque semaine","tone":"good","fromSeconds":770.44,"durationInSeconds":3.5,"pos":"bottom"}],
  theme: {"seed":"frpneus-2027","accent":"cian","font":"saira","transitions":["push","whip"]},
};
