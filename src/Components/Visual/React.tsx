"use client"

import { Center, OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
// Wrong:
// import { MeshBasicNodeMaterial } from 'three'

// Correct:
import { MeshBasicNodeMaterial } from 'three/webgpu'

import React, { Suspense } from 'react'

export function ModelRec(props: React.ComponentProps<'group'>) {
  const { scene } = useGLTF("/assetsport/react_logo-transformed.glb")

  return (
    <Center>
      <primitive object={scene} {...props} />
    </Center>
  )
}

function ModelReact() {
  return (
    <div className="relative w-full h-full min-h-72 touch-pan-y">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />

        <Suspense fallback={null}>
          <ModelRec scale={0.22} />
          <OrbitControls
            makeDefault
            rotateSpeed={1.5}
            enableZoom={false}
            enablePan={false}
            autoRotate={true}
            autoRotateSpeed={2.5}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload("/assetsport/react_logo-transformed.glb")

export default ModelReact
