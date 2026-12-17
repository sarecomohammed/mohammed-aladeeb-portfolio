import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_COLORS } from "../colors";

type OrbitalNetworkProps = {
  intensity?: number;
  reducedMotion?: boolean;
};

const NODE_COUNT = 18;

export function OrbitalNetwork({
  intensity = 1,
  reducedMotion = false,
}: OrbitalNetworkProps) {
  const group = useRef<THREE.Group>(null);
  const pulses = useRef<THREE.Points>(null);

  const { nodes, edges, pulsePositions } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const phi = Math.acos(-1 + (2 * i) / NODE_COUNT);
      const theta = Math.sqrt(NODE_COUNT * Math.PI) * phi;
      const r = 1.35 + (i % 3) * 0.22;
      pts.push(
        new THREE.Vector3(
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi) * 0.85,
          r * Math.cos(phi),
        ),
      );
    }

    const edgePairs: [number, number][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.55) edgePairs.push([i, j]);
      }
    }

    const edgePositions = new Float32Array(edgePairs.length * 6);
    edgePairs.forEach(([a, b], idx) => {
      edgePositions.set([pts[a].x, pts[a].y, pts[a].z], idx * 6);
      edgePositions.set([pts[b].x, pts[b].y, pts[b].z], idx * 6 + 3);
    });

    const nodePositions = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => nodePositions.set([p.x, p.y, p.z], i * 3));

    const pulse = new Float32Array(64 * 3);
    for (let i = 0; i < 64; i++) {
      const t = i / 64;
      const a = t * Math.PI * 2;
      pulse.set([Math.cos(a) * 1.6, Math.sin(a * 2) * 0.4, Math.sin(a) * 1.6], i * 3);
    }

    return {
      nodes: nodePositions,
      edges: edgePositions,
      pulsePositions: pulse,
    };
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    if (!reducedMotion) {
      group.current.rotation.y = t * 0.12;
      group.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    }
    if (pulses.current && !reducedMotion) {
      pulses.current.rotation.y = -t * 0.35;
      const mat = pulses.current.material as THREE.PointsMaterial;
      mat.opacity = 0.35 + Math.sin(t * 2) * 0.15 * intensity;
    }
  });

  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.7, 0.008, 8, 96]} />
        <meshBasicMaterial color={SCENE_COLORS.cyan} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.6, 0.4]}>
        <torusGeometry args={[2.05, 0.006, 8, 96]} />
        <meshBasicMaterial color={SCENE_COLORS.accent} transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[0.2, 0.1, Math.PI / 5]}>
        <torusGeometry args={[2.35, 0.004, 8, 128]} />
        <meshBasicMaterial color={SCENE_COLORS.amber} transparent opacity={0.18} />
      </mesh>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[edges, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={SCENE_COLORS.cyan}
          transparent
          opacity={0.22 * intensity}
        />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodes, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={SCENE_COLORS.accent}
          size={0.08}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>

      <points ref={pulses}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pulsePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={SCENE_COLORS.cyan}
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.4}
        />
      </points>

      <mesh>
        <icosahedronGeometry args={[0.35, 1]} />
        <meshStandardMaterial
          color={SCENE_COLORS.accent}
          emissive={SCENE_COLORS.accent}
          emissiveIntensity={0.55}
          metalness={0.4}
          roughness={0.35}
          wireframe
        />
      </mesh>
    </group>
  );
}
