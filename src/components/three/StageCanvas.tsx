import { Canvas } from "@react-three/fiber";
import { SceneWorld } from "./SceneWorld";
import { SCENE_COLORS } from "./colors";

type StageCanvasProps = {
  isMobile: boolean;
  reducedMotion: boolean;
};

export default function StageCanvas({ isMobile }: StageCanvasProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
        failIfMajorPerformanceCaveat: false,
      }}
      camera={{ position: [0, 0.35, 6.2], fov: 42, near: 0.1, far: 40 }}
      style={{ width: "100%", height: "100%", background: SCENE_COLORS.canvas }}
      onCreated={({ gl }) => {
        gl.setClearColor(SCENE_COLORS.canvas, 1);
      }}
    >
      <SceneWorld />
    </Canvas>
  );
}
