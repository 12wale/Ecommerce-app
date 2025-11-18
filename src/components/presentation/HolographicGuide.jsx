import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';

const HolographicGuide = ({ position, name, quote }) => {
  const groupRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
    if (innerRef.current) {
      innerRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Base Platform */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.2, 32]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#3B82F6"
          emissiveIntensity={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Holographic Figure */}
      <group ref={innerRef} position={[0, 2, 0]}>
        {/* Head */}
        <mesh position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#60A5FA"
            emissiveIntensity={0.8}
            transparent
            opacity={0.5}
            wireframe
          />
        </mesh>

        {/* Body */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.3, 0.5, 1.5, 8]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#60A5FA"
            emissiveIntensity={0.8}
            transparent
            opacity={0.5}
            wireframe
          />
        </mesh>

        {/* Arms */}
        <mesh position={[-0.6, 0.8, 0]} rotation={[0, 0, Math.PI / 6]}>
          <cylinderGeometry args={[0.1, 0.1, 1, 6]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#60A5FA"
            emissiveIntensity={0.8}
            transparent
            opacity={0.5}
            wireframe
          />
        </mesh>
        <mesh position={[0.6, 0.8, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <cylinderGeometry args={[0.1, 0.1, 1, 6]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#60A5FA"
            emissiveIntensity={0.8}
            transparent
            opacity={0.5}
            wireframe
          />
        </mesh>

        {/* Legs */}
        <mesh position={[-0.3, -0.5, 0]}>
          <cylinderGeometry args={[0.15, 0.1, 1, 6]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#60A5FA"
            emissiveIntensity={0.8}
            transparent
            opacity={0.5}
            wireframe
          />
        </mesh>
        <mesh position={[0.3, -0.5, 0]}>
          <cylinderGeometry args={[0.15, 0.1, 1, 6]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#60A5FA"
            emissiveIntensity={0.8}
            transparent
            opacity={0.5}
            wireframe
          />
        </mesh>
      </group>

      {/* Name Label */}
      <Text
        position={[0, 4, 0]}
        fontSize={0.4}
        color="#60A5FA"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {name}
      </Text>

      {/* Quote */}
      <Text
        position={[0, 3.3, 0]}
        fontSize={0.2}
        color="#93C5FD"
        anchorX="center"
        anchorY="middle"
        maxWidth={4}
        textAlign="center"
        outlineWidth={0.01}
        outlineColor="#000000"
      >
        "{quote}"
      </Text>

      {/* Holographic Rings */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} position={[0, 0.5 + i * 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.8 + i * 0.2, 0.9 + i * 0.2, 32]} />
          <meshBasicMaterial
            color="#3B82F6"
            transparent
            opacity={0.3 - i * 0.1}
            side={2}
          />
        </mesh>
      ))}

      {/* Point Light */}
      <pointLight position={[0, 2, 0]} color="#60A5FA" intensity={2} distance={10} />
    </group>
  );
};

export default HolographicGuide;
