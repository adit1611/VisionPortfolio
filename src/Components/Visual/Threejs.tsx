"use client";

import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Center, Resize } from "@react-three/drei";

// 1. Accept an optional scale prop (defaults to 1.5)
interface ModelProps {
  scale?: number;
}

export function ModelRec({ scale = 1.5 }: ModelProps) {
  const { scene } = useGLTF("/assetsport/three.js-transformed.glb");
  const clone = useMemo(() => scene.clone(), [scene]);

  return (
    <Center>
      {/* 2. Resize dynamically adapts to whatever scale number you pass */}
      <Resize scale={scale}>
        <primitive object={clone} />
      </Resize>
    </Center>
  );
}

// 3. Forward the scale prop from the main wrapper
export default function ModelThree({ scale = 1.5 }: ModelProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      className="w-full h-full"
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Suspense fallback={null}>
        <ModelRec scale={scale} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
      </Suspense>
    </Canvas>
  );
}