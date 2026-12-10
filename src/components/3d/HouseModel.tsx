"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export const BUILDING_MODEL_PATH = "/models/prime-pro-building.glb";
const TARGET_BUILDING_HEIGHT = 3.4;

// Smooth continuous 360-degree architectural turntable (~26 seconds per full revolution)
const FULL_TURN_SECONDS = 26;
const ROTATION_SPEED_RAD_PER_SEC = (Math.PI * 2) / FULL_TURN_SECONDS;

interface HouseModelProps {
  prefersReducedMotion: boolean;
  onReady?: () => void;
}

export default function HouseModel({
  prefersReducedMotion,
  onReady,
}: HouseModelProps) {
  const gltf = useGLTF(BUILDING_MODEL_PATH);
  const rotationGroupRef = useRef<THREE.Group>(null);

  const { centeredScene, uniformScale, offset } = useMemo(() => {
    const clone = gltf.scene.clone(true);

    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const material = child.material;
        const isTransparent = Array.isArray(material)
          ? material.some((m) => m.transparent || m.opacity < 1)
          : Boolean(material?.transparent || (material && material.opacity < 1));

        child.castShadow = !isTransparent;
        child.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const safeHeight = size.y > 0.001 ? size.y : 1;
    const scale = TARGET_BUILDING_HEIGHT / safeHeight;

    // Center X and Z at origin; sit bottom plinth cleanly at y = -TARGET_BUILDING_HEIGHT / 2
    const positionOffset: [number, number, number] = [
      -center.x * scale,
      -box.min.y * scale - TARGET_BUILDING_HEIGHT / 2,
      -center.z * scale,
    ];

    return {
      centeredScene: clone,
      uniformScale: scale,
      offset: positionOffset,
    };
  }, [gltf.scene]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useEffect(() => {
    if (prefersReducedMotion && rotationGroupRef.current) {
      rotationGroupRef.current.rotation.set(0, 0, 0);
    }
  }, [prefersReducedMotion]);

  // Delta-time-independent continuous 360-degree Y-axis rotation
  useFrame((state) => {
    if (!rotationGroupRef.current) return;

    if (prefersReducedMotion) {
      rotationGroupRef.current.rotation.y = 0;
      return;
    }

    rotationGroupRef.current.rotation.y =
      (state.clock.elapsedTime * ROTATION_SPEED_RAD_PER_SEC) % (Math.PI * 2);
  });

  return (
    <group ref={rotationGroupRef}>
      <primitive
        object={centeredScene}
        scale={uniformScale}
        position={offset}
      />
    </group>
  );
}

useGLTF.preload(BUILDING_MODEL_PATH);
