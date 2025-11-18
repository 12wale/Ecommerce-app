import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import Hotspot from '../Hotspot';
import Factory from '../models/Factory';
import SteamEngine from '../models/SteamEngine';
import Chimney from '../models/Chimney';
import HolographicGuide from '../HolographicGuide';

const SelfStrengtheningScene = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  const hotspots = [
    {
      position: [-8, 2, 0],
      title: 'Jiangnan Arsenal',
      description: 'Established in 1865, the Jiangnan Arsenal was one of the first modern military-industrial facilities in China. It produced ships, weapons, and machinery using Western technology.',
      icon: '⚙️',
      color: '#6B7280',
      stats: [
        { label: 'Founded', value: '1865' },
        { label: 'Workers', value: '3,000+' },
      ],
      quote: 'Learn the superior techniques of the barbarians to control them.',
      quoteAuthor: 'Wei Yuan',
      additionalInfo: [
        'Produced steamships and modern artillery',
        'Employed foreign engineers and technicians',
        'Translated Western technical manuals',
      ],
    },
    {
      position: [8, 2, 0],
      title: 'Telegraph Lines',
      description: 'The introduction of telegraph technology revolutionized communication in China, connecting major cities and facilitating trade and governance.',
      icon: '📡',
      color: '#6B7280',
      stats: [
        { label: 'First Line', value: '1871' },
        { label: 'Length by 1890', value: '10,000 km' },
      ],
      additionalInfo: [
        'Connected Shanghai to other treaty ports',
        'Improved military coordination',
        'Facilitated commercial transactions',
      ],
    },
    {
      position: [0, 2, -8],
      title: 'Coal Mining',
      description: 'Modern coal mining techniques were introduced to fuel the new industries. The Kaiping Mines became a model for industrial development.',
      icon: '⛏️',
      color: '#6B7280',
      stats: [
        { label: 'Kaiping Mines', value: '1878' },
        { label: 'Annual Output', value: '700,000 tons' },
      ],
      quote: 'Without coal and iron, there can be no industry.',
      quoteAuthor: 'Li Hongzhang',
    },
  ];

  return (
    <group ref={groupRef}>
      {/* Main Factory Complex */}
      <Factory position={[-8, 0, 0]} scale={1.2} color="#4a5568" />
      
      {/* Steam Engine */}
      <SteamEngine position={[0, 0, 2]} scale={0.8} />
      
      {/* Chimneys with smoke */}
      <Chimney position={[-10, 0, -2]} height={8} />
      <Chimney position={[-6, 0, -2]} height={6} />
      <Chimney position={[8, 0, -2]} height={7} />
      
      {/* Secondary Buildings */}
      <Factory position={[8, 0, 0]} scale={0.8} color="#5a6678" />
      <Factory position={[0, 0, -8]} scale={0.6} color="#4a5568" />
      
      {/* Holographic Guide */}
      <HolographicGuide
        position={[-12, 0, 8]}
        name="Li Hongzhang"
        quote="China must learn from the West to strengthen itself."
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
        Self-Strengthening Movement
      </Text>
      <Text
        position={[0, 6.5, -15]}
        fontSize={0.8}
        color="#9ca3af"
        anchorX="center"
        anchorY="middle"
      >
        1860s - 1890s
      </Text>
    </group>
  );
};

export default SelfStrengtheningScene;
