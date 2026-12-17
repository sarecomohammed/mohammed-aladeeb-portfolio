import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_COLORS } from "../colors";

type AmbientBlueprintProps = {
  intensity?: number;
  reducedMotion?: boolean;
};

export function AmbientBlueprint({
  intensity = 1,
  reducedMotion = false,
}: AmbientBlueprintProps) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!points.current || reducedMotion) return;
    const t = state.clock.elapsedTime * 0.08;
    points.current.rotation.y = t;
    points.current.position.y = Math.sin(t) * 0.15;
  });

  return (
    <group>
      <gridHelper
        args={[14, 28, SCENE_COLORS.cyan, SCENE_COLORS.cyan]}
        position={[0, -2.2, 0]}
        rotation={[0, 0, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.19, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial
          color={SCENE_COLORS.cyan}
          transparent
          opacity={0.03 * intensity}
        />
      </mesh>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={SCENE_COLORS.cyan}
          size={0.03}
          transparent
          opacity={0.35 * intensity}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
