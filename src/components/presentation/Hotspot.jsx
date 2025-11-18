import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import usePresentationStore from '../../store/presentationStore';

const Hotspot = ({ position, title, description, icon, color, stats, quote, quoteAuthor, additionalInfo }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { setActiveHotspot } = usePresentationStore();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2;
      meshRef.current.rotation.y += 0.01;
    }
  });

  const handleClick = () => {
    setActiveHotspot({
      title,
      description,
      icon,
      color,
      stats,
      quote,
      quoteAuthor,
      additionalInfo,
    });
  };

  return (
    <group position={position}>
      {/* Hotspot Sphere */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.2 : 1}
      >
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.5}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Outer Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={hovered ? 1.3 : 1}>
        <ringGeometry args={[0.4, 0.5, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} side={2} />
      </mesh>

      {/* Pulsing Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.5, 0.6, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} side={2} />
      </mesh>

      {/* Label */}
      {hovered && (
        <Text
          position={[0, 1, 0]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#000000"
        >
          {title}
        </Text>
      )}

      {/* Point Light */}
      <pointLight color={color} intensity={hovered ? 2 : 1} distance={5} />
    </group>
  );
};

export default Hotspot;
