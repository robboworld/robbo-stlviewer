import React, { memo } from 'react';
import { useControl } from 'react-three-gui';

function Lights() {
  const intensityLight = useControl('Свет', { type: 'number', min: 0, max: 1, value: 0.2 });
  const d = 8.5;

  return (
    <>
      <ambientLight intensity={intensityLight} />
      <directionalLight
        position={[-8, 12, 8]}
        shadow-camera-left={d * -1}
        shadow-camera-bottom={d * -1}
        shadow-camera-right={d}
        shadow-camera-top={d}
        shadow-camera-near={0.1}
        shadow-camera-far={1500}
        castShadow
      />
      <pointLight position={[0, -10, -20]} intensity={0.5} />
      <pointLight position={[0, -10, 20]} intensity={0.3} />
    </>
  );
}

export default memo(Lights);
