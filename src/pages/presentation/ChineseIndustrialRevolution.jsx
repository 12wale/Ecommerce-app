import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import usePresentationStore from '../../store/presentationStore';
import Timeline from '../../components/presentation/Timeline';
import InfoPanel from '../../components/presentation/InfoPanel';
import Controls from '../../components/presentation/Controls';
import LoadingScreen from '../../components/presentation/LoadingScreen';
import EraScene from '../../components/presentation/EraScene';
import AudioManager from '../../components/presentation/AudioManager';

const ChineseIndustrialRevolution = () => {
  const { currentEra, eras, showTimeline, activeHotspot } = usePresentationStore();
  const currentEraData = eras[currentEra];

  useEffect(() => {
    document.title = 'Chinese Industrial Revolution - Interactive 3D Presentation';
  }, []);

  return (
    <div className="w-full h-screen bg-gray-900 relative overflow-hidden">
      {/* 3D Canvas */}
      <Canvas
        shadows
        className="w-full h-full"
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          {/* Camera */}
          <PerspectiveCamera
            makeDefault
            position={currentEraData.cameraPosition}
            fov={60}
          />
          
          {/* Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={10}
            maxDistance={50}
            maxPolarAngle={Math.PI / 2}
          />

          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <directionalLight
            position={[10, 20, 10]}
            intensity={1}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <pointLight position={[-10, 10, -10]} intensity={0.5} color="#ff6b35" />
          <hemisphereLight intensity={0.4} groundColor="#1a1a1a" />

          {/* Background */}
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          {/* Era Scene */}
          <EraScene era={currentEra} />

          {/* Post-processing effects */}
          <EffectComposer>
            <Bloom luminanceThreshold={0.8} luminanceSmoothing={0.9} intensity={0.5} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      {/* UI Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-gray-900/90 to-transparent pointer-events-auto">
          <h1 className="text-3xl font-bold text-white mb-2">
            Chinese Industrial Revolution
          </h1>
          <p className="text-gray-300 text-sm">
            An Interactive 3D Journey Through History
          </p>
        </div>

        {/* Era Title */}
        <div className="absolute top-24 left-6 pointer-events-auto">
          <div 
            className="bg-gray-800/80 backdrop-blur-sm rounded-lg p-4 border-l-4 transition-colors duration-500"
            style={{ borderColor: currentEraData.color }}
          >
            <h2 className="text-2xl font-bold text-white mb-1">
              {currentEraData.name}
            </h2>
            <p className="text-gray-300 text-sm mb-2">{currentEraData.period}</p>
            <p className="text-gray-400 text-xs max-w-xs">
              {currentEraData.description}
            </p>
          </div>
        </div>

        {/* Timeline */}
        {showTimeline && <Timeline />}

        {/* Info Panel */}
        {activeHotspot && <InfoPanel />}

        {/* Controls */}
        <Controls />

        {/* Loading Screen */}
        <LoadingScreen />
      </div>

      {/* Audio Manager */}
      <AudioManager />
    </div>
  );
};

export default ChineseIndustrialRevolution;
