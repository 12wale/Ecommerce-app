import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const Factory = ({ position = [0, 0, 0], scale = 1, color = '#4a5568' }) => {
  const groupRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.intensity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Main Building */}
      <mesh castShadow receiveShadow position={[0, 2, 0]}>
        <boxGeometry args={[6, 4, 4]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Roof */}
      <mesh castShadow position={[0, 4.5, 0]}>
        <boxGeometry args={[6.5, 0.5, 4.5]} />
        <meshStandardMaterial color="#2d3748" roughness={0.8} />
      </mesh>

      {/* Windows - Front */}
      {[...Array(3)].map((_, i) => (
        <group key={`front-${i}`}>
          <mesh position={[-2 + i * 2, 2.5, 2.01]}>
            <boxGeometry args={[0.8, 1, 0.1]} />
            <meshStandardMaterial color="#1a1a1a" emissive="#ffaa00" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[-2 + i * 2, 1, 2.01]}>
            <boxGeometry args={[0.8, 1, 0.1]} />
            <meshStandardMaterial color="#1a1a1a" emissive="#ffaa00" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}

      {/* Windows - Side */}
      {[...Array(2)].map((_, i) => (
        <group key={`side-${i}`}>
          <mesh position={[3.01, 2.5, -1 + i * 2]}>
            <boxGeometry args={[0.1, 1, 0.8]} />
            <meshStandardMaterial color="#1a1a1a" emissive="#ffaa00" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[3.01, 1, -1 + i * 2]}>
            <boxGeometry args={[0.1, 1, 0.8]} />
            <meshStandardMaterial color="#1a1a1a" emissive="#ffaa00" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}

      {/* Door */}
      <mesh position={[0, 0.8, 2.01]}>
        <boxGeometry args={[1.2, 1.6, 0.1]} />
        <meshStandardMaterial color="#2d3748" roughness={0.9} />
      </mesh>

      {/* Loading Dock */}
      <mesh position={[0, 0.3, 3.5]}>
        <boxGeometry args={[4, 0.6, 1]} />
        <meshStandardMaterial color="#3a4556" roughness={0.8} />
      </mesh>

      {/* Point lights from windows */}
      <pointLight ref={lightRef} position={[0, 2, 2.5]} color="#ffaa00" intensity={0.5} distance={8} />
    </group>
  );
};

export default Factory;
