import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const SteamEngine = ({ position = [0, 0, 0], scale = 1 }) => {
  const wheelRef = useRef();
  const pistonRef = useRef();

  useFrame((state) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.z += 0.02;
    }
    if (pistonRef.current) {
      pistonRef.current.position.x = Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Base Platform */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[4, 0.4, 3]} />
        <meshStandardMaterial color="#2d3748" roughness={0.6} metalness={0.5} />
      </mesh>

      {/* Main Boiler */}
      <mesh position={[0, 1.5, 0]} castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.8, 0.8, 3, 16]} />
        <meshStandardMaterial color="#4a5568" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Boiler Bands */}
      {[...Array(4)].map((_, i) => (
        <mesh key={i} position={[-1.2 + i * 0.8, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.85, 0.85, 0.1, 16]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.8} />
        </mesh>
      ))}

      {/* Flywheel */}
      <group ref={wheelRef} position={[2, 1.5, 0]}>
        <mesh castShadow rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 0.3, 32]} />
          <meshStandardMaterial color="#718096" roughness={0.3} metalness={0.8} />
        </mesh>
        {/* Spokes */}
        {[...Array(6)].map((_, i) => (
          <mesh
            key={i}
            position={[0, Math.cos((i * Math.PI) / 3) * 0.6, Math.sin((i * Math.PI) / 3) * 0.6]}
            rotation={[0, Math.PI / 2, (i * Math.PI) / 3]}
          >
            <boxGeometry args={[0.2, 0.1, 1.2]} />
            <meshStandardMaterial color="#4a5568" roughness={0.4} metalness={0.7} />
          </mesh>
        ))}
      </group>

      {/* Piston */}
      <group ref={pistonRef} position={[0, 1.5, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.2, 1.5, 16]} />
          <meshStandardMaterial color="#718096" roughness={0.3} metalness={0.8} />
        </mesh>
      </group>

      {/* Connecting Rod */}
      <mesh position={[1, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 2, 8]} />
        <meshStandardMaterial color="#4a5568" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Smoke Stack */}
      <mesh position={[-1.5, 2.5, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.4, 2, 16]} />
        <meshStandardMaterial color="#2d3748" roughness={0.7} metalness={0.4} />
      </mesh>

      {/* Steam Effect Light */}
      <pointLight position={[-1.5, 3.5, 0]} color="#ffffff" intensity={0.3} distance={5} />
    </group>
  );
};

export default SteamEngine;
