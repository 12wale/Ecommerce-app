import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import Hotspot from '../Hotspot';
import Factory from '../models/Factory';
import HolographicGuide from '../HolographicGuide';

const ContemporaryScene = () => {
  const groupRef = useRef();
  const robotRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
    if (robotRef.current) {
      robotRef.current.rotation.y += 0.01;
    }
  });

  const hotspots = [
    {
      position: [-12, 2, 0],
      title: 'High-Tech Manufacturing',
      description: 'China leads in advanced manufacturing including semiconductors, electric vehicles, renewable energy equipment, and telecommunications technology.',
      icon: '💻',
      color: '#10B981',
      stats: [
        { label: 'Manufacturing GDP', value: '$4.9 trillion' },
        { label: 'Global Share', value: '28.7%' },
      ],
      quote: 'Made in China 2025: Innovation-driven development.',
      quoteAuthor: 'National Strategy',
      additionalInfo: [
        'World leader in EV production',
        'Dominant in solar panel manufacturing',
        '5G infrastructure deployment',
      ],
    },
    {
      position: [12, 2, 0],
      title: 'Automation & Robotics',
      description: 'China has become the world\'s largest market for industrial robots, with extensive automation in manufacturing to improve efficiency and quality.',
      icon: '🤖',
      color: '#10B981',
      stats: [
        { label: 'Industrial Robots', value: '1.4 million' },
        { label: 'Annual Installations', value: '250,000+' },
      ],
      additionalInfo: [
        'Largest robot market globally',
        'Automation in electronics and automotive',
        'AI-driven quality control systems',
      ],
    },
    {
      position: [0, 2, -12],
      title: 'Global Supply Chains',
      description: 'China serves as the central hub of global manufacturing supply chains, producing everything from consumer electronics to industrial machinery.',
      icon: '🌐',
      color: '#10B981',
      stats: [
        { label: 'World Exports', value: '14.7%' },
        { label: 'Manufacturing Output', value: '$4.9T' },
      ],
      quote: 'From Made in China to Created in China.',
      quoteAuthor: 'Modern Vision',
    },
  ];

  return (
    <group ref={groupRef}>
      {/* Ultra-Modern Factory Complex */}
      <Factory position={[-12, 0, 0]} scale={2.5} color="#059669" />
      <Factory position={[-16, 0, -4]} scale={2} color="#047857" />
      <Factory position={[-8, 0, -4]} scale={2} color="#065F46" />
      
      {/* Skyscrapers */}
      <group position={[-12, 0, 6]}>
        {[...Array(7)].map((_, i) => (
          <mesh key={i} position={[i * 2 - 6, 5 + Math.random() * 3, 0]} castShadow>
            <boxGeometry args={[1.5, 10 + Math.random() * 4, 1.5]} />
            <meshStandardMaterial
              color="#047857"
              roughness={0.2}
              metalness={0.8}
              emissive="#10B981"
              emissiveIntensity={0.2}
            />
          </mesh>
        ))}
      </group>
      
      {/* Automated Factory with Robots */}
      <group position={[12, 0, 0]}>
        <Factory position={[0, 0, 0]} scale={2} color="#059669" />
        
        {/* Robot Arms */}
        {[...Array(3)].map((_, i) => (
          <group key={i} ref={i === 0 ? robotRef : null} position={[i * 3 - 3, 1, 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.3, 0.3, 2, 8]} />
              <meshStandardMaterial color="#10B981" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0, 1.5, 0]} castShadow>
              <boxGeometry args={[0.4, 0.4, 0.4]} />
              <meshStandardMaterial
                color="#10B981"
                metalness={0.9}
                roughness={0.1}
                emissive="#10B981"
                emissiveIntensity={0.5}
              />
            </mesh>
          </group>
        ))}
      </group>
      
      {/* High-Tech Manufacturing Center */}
      <Factory position={[0, 0, -12]} scale={3} color="#059669" />
      <Factory position={[5, 0, -15]} scale={2.2} color="#047857" />
      <Factory position={[-5, 0, -15]} scale={2.2} color="#047857" />
      
      {/* Solar Panels */}
      <group position={[0, 0, -8]}>
        {[...Array(10)].map((_, i) => (
          <mesh key={i} position={[i * 1.5 - 7, 0.5, 0]} rotation={[-Math.PI / 6, 0, 0]}>
            <boxGeometry args={[1.2, 0.05, 2]} />
            <meshStandardMaterial
              color="#1E40AF"
              metalness={0.8}
              roughness={0.2}
              emissive="#3B82F6"
              emissiveIntensity={0.3}
            />
          </mesh>
        ))}
      </group>
      
      {/* Holographic Guide */}
      <HolographicGuide
        position={[18, 0, 8]}
        name="Modern China"
        quote="Made in China 2025: Innovation-driven development."
      />
      
      {/* Hotspots */}
      {hotspots.map((hotspot, index) => (
        <Hotspot key={index} {...hotspot} />
      ))}
      
      {/* Era Label */}
      <Text
        position={[0, 8, -18]}
        fontSize={1.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Contemporary Era
      </Text>
      <Text
        position={[0, 6.5, -18]}
        fontSize={0.8}
        color="#9ca3af"
        anchorX="center"
        anchorY="middle"
      >
        2000s - Present
      </Text>
      
      {/* Additional Lighting for Modern Feel */}
      <pointLight position={[-12, 8, 0]} color="#10B981" intensity={2} distance={20} />
      <pointLight position={[12, 8, 0]} color="#10B981" intensity={2} distance={20} />
      <pointLight position={[0, 8, -12]} color="#10B981" intensity={2} distance={20} />
    </group>
  );
};

export default ContemporaryScene;
