import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import Hotspot from '../Hotspot';
import Factory from '../models/Factory';
import Chimney from '../models/Chimney';
import HolographicGuide from '../HolographicGuide';

const ReformEraScene = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  const hotspots = [
    {
      position: [-10, 2, 0],
      title: 'Special Economic Zones',
      description: 'The establishment of SEZs in Shenzhen, Zhuhai, Shantou, and Xiamen created experimental zones for market reforms and foreign investment, transforming fishing villages into industrial powerhouses.',
      icon: '🏙️',
      color: '#3B82F6',
      stats: [
        { label: 'First SEZ', value: '1980' },
        { label: 'GDP Growth', value: '30%+ annually' },
      ],
      quote: 'It doesn\'t matter if a cat is black or white, as long as it catches mice.',
      quoteAuthor: 'Deng Xiaoping',
      additionalInfo: [
        'Tax incentives for foreign investors',
        'Relaxed regulations and trade barriers',
        'Rapid urbanization and infrastructure development',
      ],
    },
    {
      position: [10, 2, 0],
      title: 'Township Enterprises',
      description: 'Rural township and village enterprises (TVEs) became engines of growth, producing consumer goods and light industrial products with flexible market-oriented approaches.',
      icon: '🏢',
      color: '#3B82F6',
      stats: [
        { label: 'TVEs by 1996', value: '23 million' },
        { label: 'Employment', value: '135 million' },
      ],
      additionalInfo: [
        'Filled gaps in planned economy',
        'Produced consumer goods',
        'Absorbed rural surplus labor',
      ],
    },
    {
      position: [0, 2, -10],
      title: 'Export Manufacturing',
      description: 'China became the "world\'s factory" through export-oriented manufacturing, producing textiles, electronics, and consumer goods for global markets.',
      icon: '📦',
      color: '#3B82F6',
      stats: [
        { label: 'Exports 1978', value: '$9.8 billion' },
        { label: 'Exports 2000', value: '$249 billion' },
      ],
      quote: 'Reform and opening up is the path to prosperity.',
      quoteAuthor: 'Deng Xiaoping',
    },
  ];

  return (
    <group ref={groupRef}>
      {/* Modern Factory Complex - SEZ */}
      <Factory position={[-10, 0, 0]} scale={2} color="#2563EB" />
      <Factory position={[-14, 0, -3]} scale={1.5} color="#1D4ED8" />
      <Factory position={[-6, 0, -3]} scale={1.5} color="#1E40AF" />
      
      {/* High-rise Buildings */}
      <group position={[-10, 0, 5]}>
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[i * 2 - 4, 3, 0]} castShadow>
            <boxGeometry args={[1.5, 6, 1.5]} />
            <meshStandardMaterial color="#1E40AF" roughness={0.3} metalness={0.6} />
          </mesh>
        ))}
      </group>
      
      {/* Township Enterprises */}
      <group position={[10, 0, 0]}>
        {[...Array(6)].map((_, i) => (
          <Factory
            key={i}
            position={[(i % 3) * 3 - 3, 0, Math.floor(i / 3) * 3]}
            scale={0.7}
            color="#3B82F6"
          />
        ))}
      </group>
      
      {/* Export Manufacturing Zone */}
      <Factory position={[0, 0, -10]} scale={2.5} color="#2563EB" />
      <Factory position={[4, 0, -12]} scale={1.8} color="#1D4ED8" />
      
      {/* Modern Chimneys - Cleaner */}
      <Chimney position={[-12, 0, -5]} height={8} />
      <Chimney position={[2, 0, -14]} height={7} />
      
      {/* Holographic Guide */}
      <HolographicGuide
        position={[15, 0, 8]}
        name="Deng Xiaoping"
        quote="It doesn't matter if a cat is black or white, as long as it catches mice."
      />
      
      {/* Hotspots */}
      {hotspots.map((hotspot, index) => (
        <Hotspot key={index} {...hotspot} />
      ))}
      
      {/* Era Label */}
      <Text
        position={[0, 8, -15]}
        fontSize={1.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Reform and Opening
      </Text>
      <Text
        position={[0, 6.5, -15]}
        fontSize={0.8}
        color="#9ca3af"
        anchorX="center"
        anchorY="middle"
      >
        1978 - 2000s
      </Text>
    </group>
  );
};

export default ReformEraScene;
