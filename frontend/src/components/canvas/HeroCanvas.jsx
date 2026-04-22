import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows, PresentationControls } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function AbstractShape({ color, position, scale, speed = 1 }) {
  const mesh = useRef();

  useFrame((state) => {
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5 * speed) * 0.5;
    mesh.current.rotation.y += 0.01 * speed;
  });

  return (
    <Float speed={2 * speed} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial 
          color={color} 
          roughness={0.1}
          metalness={0.8}
          transmission={0.5}
          thickness={0.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <PresentationControls 
          global 
          config={{ mass: 2, tension: 500 }} 
          snap={{ mass: 4, tension: 1500 }} 
          rotation={[0, 0.3, 0]} 
          polar={[-Math.PI / 3, Math.PI / 3]} 
          azimuth={[-Math.PI / 1.4, Math.PI / 2]}
        >
          <AbstractShape color="#8b5cf6" position={[-3, 1, 0]} scale={1.5} speed={1.2} />
          <AbstractShape color="#3b82f6" position={[3, -1, -2]} scale={1.2} speed={0.8} />
          <AbstractShape color="#ec4899" position={[0, -2, 2]} scale={0.8} speed={1.5} />
          
          <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        </PresentationControls>

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
