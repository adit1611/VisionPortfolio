"use client";

import { OrbitControls, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

 const Test = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#F0F0F0");

    // 2. Camera setup
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;

    // 3. Mesh setup
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshLambertMaterial({
      color: "#468585",
      emissive: "#204040", // Lower emissive so directional light creates contrast
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // 4. Lighting
    const light = new THREE.DirectionalLight(0x9cdba6, 2);
    light.position.set(2, 2, 5);
    scene.add(light);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // 5. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 6. Animation loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate cube
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

      renderer.render(scene, camera);
    };
    animate();

    // 7. Handle window resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener("resize", handleResize);

    // 8. Cleanup on unmount (prevents memory leaks and duplicate canvases)
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-screen h-screen overflow-hidden" />

};

  
// export default Test;

const RotatingCube = () => {

    const meshRef = useRef<THREE.Mesh>({} as THREE.Mesh)

    useFrame(() => {
        if(meshRef.current) {
            meshRef.current.rotation.y += 0.1
            meshRef.current.rotation.x += 0.1
        }
    })
    return (
        <mesh ref = {meshRef}>
            <cylinderGeometry args={[1,1,1]} />
            <meshLambertMaterial color= "#468585" emissive={"#468585"} /> 
            <Sparkles count={500} scale={2} size={6} speed={0.05} noise={0.5} />
        </mesh>
    )
}

export  function Test_2() {
        return (
            <Canvas className="h-full w-full justify-center items-center align-middle bg-amber-300">
                    <OrbitControls  enableZoom  />
                    <directionalLight />
                    <color attach="background" args={["#F0F0F0"]}  />
                    <RotatingCube />
                  
            </Canvas>
        )
}

import Image from "next/image";

const techPersonas = [
  { role: "Full-Stack Architect", seed: "AdityaArchitect", bg: "0f172a", tech: "Next.js • TS • Node" },
  { role: "Creative WebGL Dev", seed: "AdityaWebGL", bg: "1e1b4b", tech: "Three.js • R3F • GLSL" },
  { role: "Cloud & DevOps Engineer", seed: "AdityaDevOps", bg: "022c22", tech: "Kubernetes • Docker • AWS" },
  { role: "AI & ML Technologist", seed: "AdityaAIEngineer", bg: "31104b", tech: "LLMs • Python • RAG" },
  { role: "Frontend UI/UX Specialist", seed: "AdityaFrontend", bg: "172554", tech: "Tailwind • Shadcn • Motion" },
  { role: "Cybersecurity Analyst", seed: "AdityaCyberSec", bg: "030712", tech: "Zero-Trust • OAuth • Crypt" },
  { role: "Mobile App Engineer", seed: "AdityaMobile", bg: "1c1917", tech: "React Native • Expo" },
  { role: "Database Engineer", seed: "AdityaDataEng", bg: "14532d", tech: "PostgreSQL • Redis • Kafka" },
  { role: "Open-Source Contributor", seed: "AdityaOpenSource", bg: "3b0764", tech: "Rust • Vite • CLI Tools" },
  { role: "Tech Founder & Hacker", seed: "AdityaFounder", bg: "1e293b", tech: "Product • Prototyping" },
];

export default function SkillfulPersonas() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-4">
      {techPersonas.map((p) => (
        <div key={p.role} className="flex flex-col items-center bg-neutral-900 border border-neutral-800 p-4 rounded-2xl text-center">
          <div className="relative w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-cyan-400/30">
            <Image
              src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${p.seed}&backgroundColor=${p.bg}`}
              alt={p.role}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <h4 className="font-semibold text-white text-sm">{p.role}</h4>
          <p className="text-xs text-neutral-400 mt-1">{p.tech}</p>
        </div>
      ))}
    </div>
  );
}