import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_COLORS } from "../colors";

type LogisticsGlobeProps = {
  intensity?: number;
  reducedMotion?: boolean;
};

/** Approximate lat/lon → sphere point (Y up). Yemen ~15.5N, 48.5E */
function latLonToVec(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function createCurve(start: THREE.Vector3, end: THREE.Vector3) {
  const mid = start.clone().add(end).multiplyScalar(0.5);
  mid.normalize().multiplyScalar(start.length() * 1.72);
  return new THREE.QuadraticBezierCurve3(start, mid, end);
}

const HUBS: { lat: number; lon: number; label: string }[] = [
  { lat: 15.3694, lon: 44.191, label: "Yemen" },
  { lat: 25.2048, lon: 55.2708, label: "Dubai" },
  { lat: 31.2304, lon: 121.4737, label: "Shanghai" },
  { lat: 1.3521, lon: 103.8198, label: "Singapore" },
  { lat: 51.5074, lon: -0.1278, label: "London" },
  { lat: 40.7128, lon: -74.006, label: "NYC" },
  { lat: 25.2854, lon: 51.531, label: "Doha" },
];

function ShippingArc({
  curve,
  intensity,
  reducedMotion,
  delay,
}: {
  curve: THREE.QuadraticBezierCurve3;
  intensity: number;
  reducedMotion: boolean;
  delay: number;
}) {
  const pulse = useRef<THREE.Mesh>(null);
  const tubeMat = useRef<THREE.MeshStandardMaterial>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (tubeMat.current) {
      tubeMat.current.emissiveIntensity =
        (0.85 + Math.sin(t * 2.2 + delay) * 0.35) * intensity;
      tubeMat.current.opacity = (0.72 + Math.sin(t * 1.6 + delay) * 0.18) * intensity;
    }
    if (glowMat.current) {
      glowMat.current.opacity =
        (0.22 + Math.sin(t * 1.8 + delay) * 0.1) * intensity;
    }
    if (pulse.current && !reducedMotion) {
      const u = ((t * 0.28 + delay * 0.17) % 1 + 1) % 1;
      const p = curve.getPoint(u);
      pulse.current.position.copy(p);
      const scale = 0.9 + Math.sin(t * 6 + delay) * 0.25;
      pulse.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      {/* Soft glow tube underneath */}
      <mesh>
        <tubeGeometry args={[curve, 80, 0.065, 12, false]} />
        <meshBasicMaterial
          ref={glowMat}
          color={SCENE_COLORS.amber}
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>
      {/* Bright primary route tube */}
      <mesh>
        <tubeGeometry args={[curve, 80, 0.032, 14, false]} />
        <meshStandardMaterial
          ref={tubeMat}
          color="#FFD56A"
          emissive={SCENE_COLORS.amber}
          emissiveIntensity={2.4}
          transparent
          opacity={1}
          roughness={0.15}
          metalness={0.5}
          toneMapped={false}
        />
      </mesh>
      {/* Traveling pulse */}
      <mesh ref={pulse}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial
          color="#FFF8D6"
          emissive={SCENE_COLORS.amber}
          emissiveIntensity={4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export function LogisticsGlobe({
  intensity = 1,
  reducedMotion = false,
}: LogisticsGlobeProps) {
  const group = useRef<THREE.Group>(null);
  const yemenGlow = useRef<THREE.Mesh>(null);

  const { hubs, curves, yemen } = useMemo(() => {
    const r = 1.55;
    const yemenPos = latLonToVec(15.3694, 44.191, r);
    const hubPts = HUBS.map((h) => latLonToVec(h.lat, h.lon, r));
    const arcCurves = hubPts.slice(1).map((p) => createCurve(p, yemenPos));
    return { hubs: hubPts, curves: arcCurves, yemen: yemenPos };
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    if (!reducedMotion) {
      group.current.rotation.y = t * 0.08;
    }
    if (yemenGlow.current) {
      const pulse = 1 + Math.sin(t * 2.4) * 0.18;
      yemenGlow.current.scale.setScalar(pulse);
      const mat = yemenGlow.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (0.28 + Math.sin(t * 2.4) * 0.12) * intensity;
    }
  });

  return (
    <group ref={group} scale={1.05}>
      <pointLight
        position={[yemen.x * 1.2, yemen.y * 1.2, yemen.z * 1.2]}
        color={SCENE_COLORS.amber}
        intensity={2.2 * intensity}
        distance={6}
      />
      <pointLight
        position={[yemen.x, yemen.y, yemen.z]}
        color={SCENE_COLORS.accent}
        intensity={1.6 * intensity}
        distance={4}
      />
      <mesh>
        <sphereGeometry args={[1.55, 40, 40]} />
        <meshBasicMaterial
          color={SCENE_COLORS.cyan}
          wireframe
          transparent
          opacity={0.12 * intensity}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.52, 32, 32]} />
        <meshStandardMaterial
          color="#0B1220"
          transparent
          opacity={0.55}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {[0.5, 1.0, 1.35].map((ry, i) => (
        <mesh key={ry} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry
            args={[
              Math.sqrt(1.55 ** 2 - (ry - 0.75) ** 2) || 1.2,
              0.004,
              6,
              64,
            ]}
          />
          <meshBasicMaterial
            color={SCENE_COLORS.cyan}
            transparent
            opacity={0.12 + i * 0.04}
          />
        </mesh>
      ))}

      {curves.map((curve, i) => (
        <ShippingArc
          key={i}
          curve={curve}
          intensity={intensity}
          reducedMotion={reducedMotion}
          delay={i}
        />
      ))}

      {hubs.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i === 0 ? 0.11 : 0.048, 16, 16]} />
          <meshStandardMaterial
            color={i === 0 ? SCENE_COLORS.accent : "#FFD56A"}
            emissive={i === 0 ? SCENE_COLORS.accent : SCENE_COLORS.amber}
            emissiveIntensity={i === 0 ? 2.4 : 1.45}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Yemen luminous halo */}
      <mesh ref={yemenGlow} position={yemen}>
        <sphereGeometry args={[0.22, 20, 20]} />
        <meshBasicMaterial
          color={SCENE_COLORS.accent}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>

      {["Customers", "Operations", "Pricing", "Invoicing"].map((label, i) => {
        const a = (i / 4) * Math.PI * 2;
        const pos = yemen
          .clone()
          .normalize()
          .multiplyScalar(2.05)
          .add(
            new THREE.Vector3(
              Math.cos(a) * 0.35,
              Math.sin(a) * 0.35,
              Math.sin(a * 1.3) * 0.2,
            ),
          );
        return (
          <mesh key={label} position={pos}>
            <octahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial
              color={SCENE_COLORS.cyan}
              emissive={SCENE_COLORS.cyan}
              emissiveIntensity={0.85}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}
