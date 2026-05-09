'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, MeshDistortMaterial, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ConstructionBlock = ({ position, args, color }: any) => {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = Math.cos(t / 4) / 8;
    mesh.current.rotation.y = Math.sin(t / 4) / 8;
    mesh.current.position.y = position[1] + Math.sin(t / 2) / 10;
  });

  return (
    <mesh position={position} ref={mesh}>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  );
};

const AbstractStructure = () => {
  return (
    <group>
      <ConstructionBlock position={[0, 0, 0]} args={[2, 2, 2]} color="#64748b" />
      <ConstructionBlock position={[1.5, 1, 0]} args={[1, 3, 1]} color="#94a3b8" />
      <ConstructionBlock position={[-1.5, -0.5, 1]} args={[1.5, 1.5, 1.5]} color="#475569" />
      <ConstructionBlock position={[0, -1.5, -1]} args={[3, 0.5, 2]} color="#cbd5e1" />
    </group>
  );
};

const Hero3D = () => {
  return (
    <div className="absolute inset-0 -z-10 bg-slate-50">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <AbstractStructure />
        </Float>
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        
        {/* Background particles or something subtle */}
        <mesh position={[0, 0, -5]}>
          <planeGeometry args={[20, 20]} />
          <meshBasicMaterial color="#f8fafc" />
        </mesh>
      </Canvas>
    </div>
  );
};

export default Hero3D;
