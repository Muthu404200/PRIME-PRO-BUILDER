"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type ViewportTier = "mobile" | "tablet" | "desktop";

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const CAMERA_PRESETS: Record<ViewportTier, CameraPreset> = {
  desktop: {
    position: [3.35, 1.32, 5.65],
    target: [0, 0.04, 0],
    fov: 38,
  },
  tablet: {
    position: [3.65, 1.42, 6.05],
    target: [0, 0.04, 0],
    fov: 40,
  },
  mobile: {
    position: [3.95, 1.52, 6.55],
    target: [0, 0.06, 0],
    fov: 42,
  },
};

interface HouseControlsProps {
  viewportTier: ViewportTier;
}

export default function HouseControls({ viewportTier }: HouseControlsProps) {
  const preset = CAMERA_PRESETS[viewportTier];
  const fixedPositionRef = useRef(new THREE.Vector3(...preset.position));
  const fixedTargetRef = useRef(new THREE.Vector3(...preset.target));
  const needsSyncRef = useRef(true);

  useEffect(() => {
    fixedPositionRef.current.set(...preset.position);
    fixedTargetRef.current.set(...preset.target);
    needsSyncRef.current = true;
  }, [preset]);

  // Keep camera position, FOV, and lookAt strictly fixed (zero zoom or dolly movement)
  useFrame((state) => {
    const cam = state.camera;

    if (
      cam instanceof THREE.PerspectiveCamera &&
      cam.fov !== preset.fov
    ) {
      cam.fov = preset.fov;
      cam.updateProjectionMatrix();
    }

    if (needsSyncRef.current) {
      cam.position.copy(fixedPositionRef.current);
      cam.lookAt(fixedTargetRef.current);
      needsSyncRef.current = false;
    }
  });

  return null;
}
