import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_COLORS } from "../colors";

type ExplodedArchitectureProps = {
  explode: number; // 0..1
  intensity?: number;
  reducedMotion?: boolean;
  rtl?: boolean;
};

const LAYERS = [
  { name: "UI Layer", color: SCENE_COLORS.cyan, y: 1.2 },
  { name: "API Gateway", color: SCENE_COLORS.amber, y: 0.4 },
  { name: "Business Logic", color: SCENE_COLORS.accent, y: -0.4 },
  { name: "Database & Index", color: "#7DD3FC", y: -1.2 },
] as const;

export function ExplodedArchitecture({
  explode,
  intensity = 1,
  reducedMotion = false,
}: ExplodedArchitectureProps) {
  const group = useRef<THREE.Group>(null);
  const particles = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 0.6;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current && !reducedMotion) {
      group.current.rotation.y = Math.sin(t * 0.15) * 0.15;
    }
    if (particles.current) {
      const pos = particles.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < arr.length / 3; i++) {
        if (!reducedMotion) {
          arr[i * 3 + 1] -= 0.012 + (i % 5) * 0.001;
          if (arr[i * 3 + 1] < -2.4) arr[i * 3 + 1] = 2.4;
        }
      }
      pos.needsUpdate = true;
    }
  });

  const separation = 0.55 + explode * 1.15;

  return (
    <group ref={group}>
      {LAYERS.map((layer, i) => {
        const y = (1.5 - i) * separation - separation * 0.75;
        return (
          <group key={layer.name} position={[0, y, 0]}>
            <mesh>
              <boxGeometry args={[2.4, 0.12, 1.6]} />
              <meshStandardMaterial
                color={layer.color}
                transparent
                opacity={0.22 * intensity}
                emissive={layer.color}
                emissiveIntensity={0.25}
                metalness={0.3}
                roughness={0.4}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[2.4, 0.12, 1.6]} />
              <meshBasicMaterial
                color={layer.color}
                wireframe
                transparent
                opacity={0.45 * intensity}
              />
            </mesh>
          </group>
        );
      })}

      <points ref={particles} position={[1.55, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={SCENE_COLORS.cyan}
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.75 * intensity}
        />
      </points>

      {/* Structured data matrix hint */}
      <group position={[1.55, -2.1, 0]}>
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 5 }).map((_, c) => (
            <mesh
              key={`${r}-${c}`}
              position={[(c - 2) * 0.12, (2 - r) * 0.12, 0]}
            >
              <boxGeometry args={[0.06, 0.06, 0.06]} />
              <meshStandardMaterial
                color={SCENE_COLORS.cyan}
                emissive={SCENE_COLORS.cyan}
                emissiveIntensity={0.35}
                transparent
                opacity={0.7}
              />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
}
