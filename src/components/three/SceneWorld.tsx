import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSceneProgress } from "@/context/SceneProgressContext";
import { OrbitalNetwork } from "./scenes/OrbitalNetwork";
import { LogisticsGlobe } from "./scenes/LogisticsGlobe";
import { ExplodedArchitecture } from "./scenes/ExplodedArchitecture";
import { AmbientBlueprint } from "./scenes/AmbientBlueprint";
import { SCENE_COLORS } from "./colors";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function SceneWorld() {
  const {
    chapter,
    chapterProgress,
    pointer,
    subjectOffsetX,
    reducedMotion,
    isMobile,
  } = useSceneProgress();

  const root = useRef<THREE.Group>(null);
  const cameraTarget = useRef(new THREE.Vector3(subjectOffsetX, 0, 0));
  const smoothPointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const damp = 1 - Math.exp(-delta * 3.2);
    smoothPointer.current.x = lerp(smoothPointer.current.x, pointer.x, damp);
    smoothPointer.current.y = lerp(smoothPointer.current.y, pointer.y, damp);

    const px = reducedMotion || isMobile ? 0 : smoothPointer.current.x;
    const py = reducedMotion || isMobile ? 0 : smoothPointer.current.y;

    let targetX = subjectOffsetX;
    let targetY = 0;
    let targetZ = 0;
    let camZ = 6.2;
    let camY = 0.35;

    switch (chapter) {
      case "hero":
        targetX = subjectOffsetX;
        targetY = 0;
        camZ = 5.8;
        break;
      case "weps":
        targetX = subjectOffsetX * 0.85;
        targetY = 0.1;
        camZ = 5.0;
        camY = 0.55;
        break;
      case "architecture":
        targetX = subjectOffsetX * 0.7;
        targetY = 0;
        camZ = 6.5;
        camY = 0.2;
        break;
      case "projects":
        targetX = subjectOffsetX * 0.55;
        targetY = 0.2;
        camZ = 7;
        break;
      case "experience":
        targetX = subjectOffsetX * 0.35;
        targetY = -0.4;
        camZ = 8;
        break;
      case "contact":
        targetX = subjectOffsetX * 0.75;
        targetY = 0;
        camZ = 6.2;
        break;
    }

    cameraTarget.current.x = lerp(cameraTarget.current.x, targetX, damp);
    cameraTarget.current.y = lerp(cameraTarget.current.y, targetY, damp);
    cameraTarget.current.z = lerp(cameraTarget.current.z, targetZ, damp);

    if (root.current) {
      root.current.position.x = lerp(root.current.position.x, targetX, damp);
      root.current.position.y = lerp(root.current.position.y, targetY + py * -0.25, damp);
      root.current.rotation.y = lerp(root.current.rotation.y, px * 0.18, damp);
      root.current.rotation.x = lerp(root.current.rotation.x, py * 0.1, damp);
    }

    state.camera.position.x = lerp(state.camera.position.x, px * 0.35, damp);
    state.camera.position.y = lerp(state.camera.position.y, camY + py * 0.2, damp);
    state.camera.position.z = lerp(state.camera.position.z, camZ, damp);
    state.camera.lookAt(cameraTarget.current);
  });

  const heroVis = chapter === "hero" || chapter === "contact" ? 1 : chapter === "projects" ? 0.15 : 0;
  const globeVis = chapter === "weps" ? 1 : 0;
  const archVis = chapter === "architecture" ? 1 : 0;
  const ambientVis =
    chapter === "experience" || chapter === "projects"
      ? 1
      : chapter === "contact"
        ? 0.35
        : chapter === "architecture"
          ? 0.2
          : 0;

  const explode =
    chapter === "architecture" ? Math.min(1, 0.25 + chapterProgress * 0.9) : 0.15;

  return (
    <>
      <color attach="background" args={[SCENE_COLORS.canvas]} />
      <fog attach="fog" args={[SCENE_COLORS.fog, 8, 18]} />
      <ambientLight intensity={0.55} color={SCENE_COLORS.ambient} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={0.65}
        color={SCENE_COLORS.key}
      />
      <pointLight
        position={[-3, 2, 4]}
        intensity={1.1}
        color={SCENE_COLORS.rim}
        distance={14}
      />
      <pointLight
        position={[3, -1, 2]}
        intensity={0.55}
        color={SCENE_COLORS.accent}
        distance={10}
      />

      <group ref={root}>
        <group visible={heroVis > 0.05} scale={heroVis > 0.5 ? 1 : 0.85}>
          <OrbitalNetwork
            intensity={Math.max(heroVis, chapter === "contact" ? 0.55 : 0)}
            reducedMotion={reducedMotion}
          />
        </group>

        <group visible={globeVis > 0.05}>
          <LogisticsGlobe intensity={globeVis} reducedMotion={reducedMotion} />
        </group>

        <group visible={archVis > 0.05}>
          <ExplodedArchitecture
            explode={explode}
            intensity={archVis}
            reducedMotion={reducedMotion}
          />
        </group>
      </group>

      <group visible={ambientVis > 0.05} position={[0, 0, -1]}>
        <AmbientBlueprint intensity={ambientVis} reducedMotion={reducedMotion} />
      </group>
    </>
  );
}
