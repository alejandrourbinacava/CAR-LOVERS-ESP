import React from "react";
import { Composition } from "remotion";
import { CarVideo } from "./CarVideo";
import { videoConfig } from "./config";
import { StyleTest } from "./StyleTest";
import { MotionKitDemo, DEMO_FRAMES } from "./MotionKitDemo";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="CarVideo"
        component={CarVideo}
        durationInFrames={Math.max(
          1,
          Math.round(videoConfig.totalDurationInSeconds * videoConfig.fps)
        )}
        fps={videoConfig.fps}
        width={videoConfig.width}
        height={videoConfig.height}
      />
      <Composition id="StyleTest" component={StyleTest} durationInFrames={700} fps={30} width={1920} height={1080} />
      {/* Escaparate del motion kit (solo Studio/stills). Props: { seed } o { theme: { seed, accent, font, transitions } } */}
      <Composition id="MotionKitDemo" component={MotionKitDemo} durationInFrames={DEMO_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ seed: "car-lovers-kit-demo" }} />
    </>
  );
};
