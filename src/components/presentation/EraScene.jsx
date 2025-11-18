import { Suspense } from 'react';
import SelfStrengtheningScene from './scenes/SelfStrengtheningScene';
import RepublicanEraScene from './scenes/RepublicanEraScene';
import GreatLeapForwardScene from './scenes/GreatLeapForwardScene';
import ReformEraScene from './scenes/ReformEraScene';
import ContemporaryScene from './scenes/ContemporaryScene';

const EraScene = ({ era }) => {
  return (
    <Suspense fallback={null}>
      <group>
        {/* Ground Plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
        </mesh>

        {/* Era-specific scenes */}
        {era === 0 && <SelfStrengtheningScene />}
        {era === 1 && <RepublicanEraScene />}
        {era === 2 && <GreatLeapForwardScene />}
        {era === 3 && <ReformEraScene />}
        {era === 4 && <ContemporaryScene />}
      </group>
    </Suspense>
  );
};

export default EraScene;
