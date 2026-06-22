import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';

const AnimatedSpheres = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      {/* Primary Blue Sphere */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <Sphere args={[1.5, 64, 64]} position={[-3, 1, -5]}>
          <MeshDistortMaterial 
            color="#2563EB" 
            distort={0.4} 
            speed={2} 
            roughness={0.2} 
            metalness={0.8} 
          />
        </Sphere>
      </Float>
      
      {/* Secondary Neutral Sphere (Wireframe) */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <Sphere args={[1.2, 32, 32]} position={[4, -1, -8]}>
          <MeshDistortMaterial 
            color="#A1A1AA" 
            distort={0.3} 
            speed={1.5} 
            roughness={0.1} 
            metalness={0.5} 
            wireframe={true} 
            transparent
            opacity={0.3}
          />
        </Sphere>
      </Float>

      {/* Small Accent Sphere */}
      <Float speed={3} rotationIntensity={2} floatIntensity={3}>
        <Sphere args={[0.5, 32, 32]} position={[0, -3, -4]}>
          <MeshDistortMaterial 
            color="#60A5FA" 
            distort={0.5} 
            speed={3} 
            roughness={0.1} 
            metalness={0.5} 
          />
        </Sphere>
      </Float>
      
      {/* Background Particles/Stars */}
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
    </>
  );
};

const HeroBackground = () => {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none',
      opacity: 0.6
    }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <AnimatedSpheres />
      </Canvas>
    </div>
  );
};

export default HeroBackground;
