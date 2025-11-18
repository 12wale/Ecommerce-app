import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import Hotspot from '../Hotspot';
import Factory from '../models/Factory';
import Chimney from '../models/Chimney';
import HolographicGuide from '../HolographicGuide';

const GreatLeapForwardScene = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  const hotspots = [
    {
      position: [-8, 2, 0],
      title: 'Backyard Furnaces',
      description: 'The Great Leap Forward mobilized millions to produce steel in small backyard furnaces. While ambitious, the campaign faced significant technical and quality challenges.',
      icon: '🔥',
      color: '#EF4444',
      stats: [
        { label: 'Furnaces Built', value: '600,000+' },
        { label: 'Steel Target 1958', value: '10.7M tons' },
      ],
      quote: 'Catch up with Britain in 15 years.',
      quoteAuthor: 'Mao Zedong',
      additionalInfo: [
        'Mass mobilization of rural population',
        'Quality issues with produced steel',
        'Diverted labor from agriculture',
      ],
    },
    {
      position: [8, 2, 0],
      title: 'Collective Communes',
      description: 'Agricultural communes were reorganized to support industrial production, with collective ownership and centralized planning.',
      icon: '🏭',
      color: '#EF4444',
      stats: [
        { label: 'Communes Formed', value: '26,000+' },
        { label: 'People Involved', value: '500M+' },
      ],
      additionalInfo: [
        'Combined agricultural and industrial work',
        'Communal dining halls and facilities',
        'Ambitious production targets',
      ],
    },
    {
      position: [0, 2, -8],
      title: 'Heavy Industry Focus',
      description: 'The campaign prioritized heavy industry development, particularly steel, coal, and machinery production, often at the expense of other sectors.',
      icon: '⚒️',
      color: '#EF4444',
      stats: [
        { label: 'Investment Share', value: '88%' },
        { label: 'Coal Production', value: '270M tons' },
      ],
      quote: 'More, faster, better, cheaper.',
      quoteAuthor: 'Campaign Slogan',
    },
  ];

  return (
    <group ref={groupRef}>
      {/* Large Industrial Complex */}
      <Factory position={[-8, 0, 0]} scale={2} color="#DC2626" />
      <Factory position={[-12, 0, -4]} scale={1.5} color="#B91C1C" />
      
      {/* Multiple Chimneys - Heavy Industry */}
      <Chimney position={[-10, 0, -2]} height={12} />
      <Chimney position={[-6, 0, -3]} height={11} />
      <Chimney position={[-14, 0, -5]} height={10} />
      <Chimney position={[8, 0, -2]} height={9} />
      
      {/* Commune Buildings */}
      <group position={[8, 0, 0]}>
        {[...Array(4)].map((_, i) => (
          <Factory
            key={i}
            position={[i * 3 - 4.5, 0, 0]}
            scale={0.8}
            color="#991B1B"
          />
        ))}
      </group>
      
      {/* Steel Production Area */}
      <Factory position={[0, 0, -8]} scale={1.8} color="#DC2626" />
      <Chimney position={[2, 0, -10]} height={11} />
      
      {/* Holographic Guide */}
      <HolographicGuide
        position={[-15, 0, 8]}
        name="Mao Zedong"
        quote="Catch up with Britain in 15 years."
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
        Great Leap Forward
      </Text>
      <Text
        position={[0, 6.5, -15]}
        fontSize={0.8}
        color="#9ca3af"
        anchorX="center"
        anchorY="middle"
      >
        1958 - 1962
      </Text>
    </group>
  );
};

export default GreatLeapForwardScene;
