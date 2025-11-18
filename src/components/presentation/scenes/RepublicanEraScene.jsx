import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import Hotspot from '../Hotspot';
import Factory from '../models/Factory';
import Chimney from '../models/Chimney';
import HolographicGuide from '../HolographicGuide';

const RepublicanEraScene = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  const hotspots = [
    {
      position: [-10, 2, 0],
      title: 'Textile Mills',
      description: 'The Republican era saw rapid expansion of textile manufacturing, particularly in Shanghai and other coastal cities. Chinese entrepreneurs established modern mills competing with foreign enterprises.',
      icon: '🧵',
      color: '#8B5CF6',
      stats: [
        { label: 'Mills by 1920', value: '100+' },
        { label: 'Workers', value: '200,000+' },
      ],
      quote: 'Industry is the foundation of national strength.',
      quoteAuthor: 'Sun Yat-sen',
      additionalInfo: [
        'Cotton mills dominated the industry',
        'Employed large numbers of women workers',
        'Competed with Japanese imports',
      ],
    },
    {
      position: [10, 2, 0],
      title: 'Railway Expansion',
      description: 'Railways became the arteries of industrial development, connecting resource-rich interior regions with coastal manufacturing centers and ports.',
      icon: '🚂',
      color: '#8B5CF6',
      stats: [
        { label: 'Track Length 1911', value: '9,000 km' },
        { label: 'Track Length 1937', value: '21,000 km' },
      ],
      additionalInfo: [
        'Facilitated coal and iron ore transport',
        'Connected major industrial cities',
        'Enabled troop movements during conflicts',
      ],
    },
    {
      position: [0, 2, -10],
      title: 'Flour Mills',
      description: 'Modern flour milling became a major industry, with mechanized mills replacing traditional methods and supplying growing urban populations.',
      icon: '🌾',
      color: '#8B5CF6',
      stats: [
        { label: 'Major Mills', value: '50+' },
        { label: 'Daily Capacity', value: '10,000 tons' },
      ],
      quote: 'Economic development requires modern industry.',
      quoteAuthor: 'Zhang Jian',
    },
  ];

  return (
    <group ref={groupRef}>
      {/* Textile Factory Complex */}
      <Factory position={[-10, 0, 0]} scale={1.5} color="#7C3AED" />
      <Factory position={[-6, 0, -3]} scale={1.2} color="#8B5CF6" />
      
      {/* Railway Station */}
      <group position={[10, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[8, 3, 4]} />
          <meshStandardMaterial color="#6D28D9" roughness={0.7} />
        </mesh>
        <mesh position={[0, 3.5, 0]}>
          <boxGeometry args={[8.5, 0.5, 4.5]} />
          <meshStandardMaterial color="#5B21B6" roughness={0.8} />
        </mesh>
      </group>
      
      {/* Chimneys */}
      <Chimney position={[-12, 0, -2]} height={10} />
      <Chimney position={[-8, 0, -4]} height={9} />
      <Chimney position={[-4, 0, -2]} height={8} />
      
      {/* Flour Mill */}
      <Factory position={[0, 0, -10]} scale={1} color="#7C3AED" />
      <Chimney position={[2, 0, -12]} height={7} />
      
      {/* Holographic Guide */}
      <HolographicGuide
        position={[0, 0, 10]}
        name="Sun Yat-sen"
        quote="Industry is the foundation of national strength."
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
        Republican Era
      </Text>
      <Text
        position={[0, 6.5, -15]}
        fontSize={0.8}
        color="#9ca3af"
        anchorX="center"
        anchorY="middle"
      >
        1910s - 1940s
      </Text>
    </group>
  );
};

export default RepublicanEraScene;
