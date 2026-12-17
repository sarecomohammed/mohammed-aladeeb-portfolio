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

function createArc(
  start: THREE.Vector3,
  end: THREE.Vector3,
  segments = 48,
): Float32Array {
  const mid = start.clone().add(end).multiplyScalar(0.5);
  mid.normalize().multiplyScalar(start.length() * 1.45);
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const pts = curve.getPoints(segments);
  const arr = new Float32Array(pts.length * 3);
  pts.forEach((p, i) => arr.set([p.x, p.y, p.z], i * 3));
  return arr;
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

export function LogisticsGlobe({
  intensity = 1,
  reducedMotion = false,
}: LogisticsGlobeProps) {
  const group = useRef<THREE.Group>(null);
  const arcsRef = useRef<THREE.Group>(null);

  const { hubs, arcs, yemen } = useMemo(() => {
    const r = 1.55;
    const yemenPos = latLonToVec(15.3694, 44.191, r);
    const hubPts = HUBS.map((h) => latLonToVec(h.lat, h.lon, r));
    const arcGeoms = hubPts.slice(1).map((p) => createArc(p, yemenPos));
    return { hubs: hubPts, arcs: arcGeoms, yemen: yemenPos };
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    if (!reducedMotion) {
      group.current.rotation.y = t * 0.08;
    }
    if (arcsRef.current) {
      arcsRef.current.children.forEach((child, i) => {
        const mat = (child as THREE.Line).material as THREE.LineBasicMaterial;
        mat.opacity =
          (0.35 + Math.sin(t * 1.8 + i) * 0.25) * intensity;
      });
    }
  });

  return (
    <group ref={group} scale={1.05}>
      <mesh>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshBasicMaterial
          color={SCENE_COLORS.cyan}
          wireframe
          transparent
          opacity={0.18 * intensity}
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

      {/* Latitude rings */}
      {[0.5, 1.0, 1.35].map((ry, i) => (
        <mesh key={ry} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[Math.sqrt(1.55 ** 2 - (ry - 0.75) ** 2) || 1.2, 0.004, 6, 64]} />
          <meshBasicMaterial
            color={SCENE_COLORS.cyan}
            transparent
            opacity={0.12 + i * 0.04}
          />
        </mesh>
      ))}

      <group ref={arcsRef}>
        {arcs.map((positions, i) => (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[positions, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial
              color={SCENE_COLORS.amber}
              transparent
              opacity={0.55}
            />
          </line>
        ))}
      </group>

      {hubs.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i === 0 ? 0.06 : 0.035, 12, 12]} />
          <meshStandardMaterial
            color={i === 0 ? SCENE_COLORS.accent : SCENE_COLORS.amber}
            emissive={i === 0 ? SCENE_COLORS.accent : SCENE_COLORS.amber}
            emissiveIntensity={i === 0 ? 0.9 : 0.55}
          />
        </mesh>
      ))}

      {/* Operational nodes orbit near Yemen */}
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
            <octahedronGeometry args={[0.05, 0]} />
            <meshStandardMaterial
              color={SCENE_COLORS.cyan}
              emissive={SCENE_COLORS.cyan}
              emissiveIntensity={0.6}
            />
          </mesh>
        );
      })}
    </group>
  );
}
