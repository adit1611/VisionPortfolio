"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import {Personal} from "./Pc";

export default function PcCanvas() {
  const [deviceSize, setDeviceSize] = useState<"small" | "large" | "veryLarge" | "medium">("small");

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1536) {
        setDeviceSize("veryLarge");
      } else if (width >= 1024) {
        setDeviceSize("large");
      }  else if (width < 1024 && width >= 764) {
        setDeviceSize("medium");
      }
       else {
        setDeviceSize("small");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Re-calibrated scale for 200px / 500px / 800px heights
  const modelScale =
    deviceSize === "veryLarge"
      ?1.7
      : deviceSize === "large"
      ? 1.5
      : deviceSize === "medium" 
      ? 1.2
      : 1.0;

  // Re-centered Y-position to keep the rig balanced in frame
  const modelPosition: [number, number, number] =
    deviceSize === "veryLarge"
      ? [0, -3.0, -1.5]
      : deviceSize === "large"
      ? [0, -2.4, -1.2]
      : [0, -1.2, -0.6];

  return (
    // 200px (mobile/medium) -> 500px (large) -> 800px (very large)
    <div className="w-full h-40 lg:h-60 2xl:h-120 @max-4xl:h-160 relative">
      <Canvas
        frameloop="demand"
        shadows
        camera={{ position: [20, 3, 5], fov: 25 }}
        gl={{ preserveDrawingBuffer: true }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <OrbitControls
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <ambientLight intensity={1.5} />
          <directionalLight position={[10, 10, 5]} intensity={2} />

          <Personal scale={modelScale} position={modelPosition} />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  );
}