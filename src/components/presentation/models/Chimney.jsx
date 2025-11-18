import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Chimney = ({ position = [0, 0, 0], height = 8 }) => {
  const smokeRef = useRef();
  const particlesRef = useRef();

  // Create smoke particles
  const particles = useMemo(() => {
    const count = 50;
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.5;
      positions[i * 3 + 1] = Math.random() * height;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: 0.05 + Math.random() * 0.05,
        z: (Math.random() - 0.5) * 0.02,
      });
    }

    return { positions, velocities };
  }, [height]);

  useFrame(() => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array;

      for (let i = 0; i < particles.velocities.length; i++) {
        positions[i * 3] += particles.velocities[i].x;
        positions[i * 3 + 1] += particles.velocities[i].y;
        positions[i * 3 + 2] += particles.velocities[i].z;

        // Reset particle if it goes too high
        if (positions[i * 3 + 1] > height + 5) {
          positions[i * 3] = (Math.random() - 0.5) * 0.5;
          positions[i * 3 + 1] = height;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
        }
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (smokeRef.current) {
      smokeRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group position={position}>
      {/* Chimney Base */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2, 1, 2]} />
        <meshStandardMaterial color="#2d3748" roughness={0.8} />
      </mesh>

      {/* Chimney Stack */}
      <mesh position={[0, height / 2 + 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.8, height, 8]} />
        <meshStandardMaterial color="#4a5568" roughness={0.7} />
      </mesh>

      {/* Chimney Bands */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} position={[0, 2 + i * (height / 3), 0]}>
          <cylinderGeometry args={[0.65, 0.65, 0.2, 8]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.6} metalness={0.5} />
        </mesh>
      ))}

      {/* Chimney Top */}
      <mesh position={[0, height + 0.8, 0]}>
        <cylinderGeometry args={[0.7, 0.6, 0.4, 8]} />
        <meshStandardMaterial color="#2d3748" roughness={0.7} />
      </mesh>

      {/* Smoke Particles */}
      <group ref={smokeRef} position={[0, height + 1, 0]}>
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particles.positions.length / 3}
              array={particles.positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.3}
            color="#666666"
            transparent
            opacity={0.4}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>

      {/* Glow at top */}
      <pointLight position={[0, height + 1, 0]} color="#ff6b35" intensity={0.5} distance={8} />
    </group>
  );
};

export default Chimney;
