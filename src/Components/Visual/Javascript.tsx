"use client"
import { OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React, { Suspense } from 'react'

interface ModelProps {
  scale?: number;
}
// 1. Separate component to call the hook and render the 3D model
export function ModelRec(props: any) {
  const { scene } = useGLTF("/assetsport/node-transformed.glb");

  return <primitive object={scene} {...props} />;
}


function Modeljs({scale = 4}:ModelProps) {
  return (
    <Canvas>
        <ambientLight intensity={1.2} />
        <directionalLight/>
        <Suspense fallback={null}>
            <ModelRec scale={4}  position={[0,1,0]}/>
            <OrbitControls rotateSpeed={1.5} enableZoom={false}
            autoRotate={true}
            // autoRotateSpeed={2.5} // Positive spins left, negative (e.g. -2.5) spins right
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 3} />
        </Suspense>
    </Canvas>
  )
}

useGLTF.preload("/assetsport/node-transformed.glb");

export default Modeljs;