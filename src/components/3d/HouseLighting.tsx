"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

interface HouseLightingProps {
  enableShadows?: boolean;
}

export default function HouseLighting({
  enableShadows = true,
}: HouseLightingProps) {
  return (
    <>
      {/* Soft architectural sky-to-limestone hemisphere fill */}
      <hemisphereLight args={["#EEF5FC", "#D6CBBF", 0.78]} />
      <ambientLight intensity={0.26} />

      {/* Warm golden-hour key sunlight */}
      <directionalLight
        position={[6.5, 9.5, 7.5]}
        intensity={1.9}
        color="#FFF7EC"
        castShadow={enableShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-radius={3}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-3.8}
        shadow-camera-right={3.8}
        shadow-camera-top={3.8}
        shadow-camera-bottom={-3.8}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      {/* Cool architectural sky fill from opposite elevation */}
      <directionalLight
        position={[-6, 4.5, -5.5]}
        intensity={0.7}
        color="#C2DDF7"
      />

      {/* Subtle warm front-bottom bounce for lobby & soffit depth */}
      <directionalLight
        position={[0, -2.5, 6]}
        intensity={0.28}
        color="#FDE8D4"
      />

      {/* Procedural studio/sky environment (zero external HDRI fetch) */}
      <Environment resolution={128} frames={1} environmentIntensity={0.88}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#FFFFFF"
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 10, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#FFF2E0"
          position={[8, 3, 6]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[8, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.15}
          color="#CFE4FA"
          position={[-8, 3, -4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 8, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.65}
          color="#E8F0F8"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={12}
        />
      </Environment>

      {/* Single-frame baked ground contact shadow beneath building plinth */}
      <ContactShadows
        position={[0, -1.705, 0]}
        opacity={0.28}
        scale={6.4}
        blur={2.4}
        far={3.4}
        resolution={256}
        frames={1}
        color="#153B70"
      />
    </>
  );
}
