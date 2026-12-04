import React, { memo, Suspense, useState } from 'react';
import PropTypes from 'prop-types';
import { Button } from 'react-bootstrap';
import { Canvas } from 'react-three-fiber';
import classNames from 'classnames';
import { Controls } from 'react-three-gui';
import { OrbitControls } from 'drei';
import STLModel from './STLModel';
import STLLights from './STLLights';

import './STLViewer.css';

function STLViewer({ file, cameraZPosition }) {
  const [settings, setSettings] = useState(true);
  const classSettings = classNames('STLViewer__settings', {
    'd-none': settings,
  });

  return (
    <>
      <Canvas camera={{ near: 1, far: 10000, position: [0, 0, cameraZPosition * 1.5] }}>
        <STLLights />
        <Suspense fallback={null}>
          <STLModel file={file} />
        </Suspense>
        <OrbitControls enablePan={false} />
      </Canvas>
      <div className={classSettings}>
        <Controls />
      </div>
      <Button className="position-absolute" variant="outline-light" style={{ top: 0, left: 0, fontSize: '16px' }} onClick={() => setSettings(!settings)}>
        Настройки
      </Button>
    </>
  );
}

STLViewer.propTypes = {
  file: PropTypes.string.isRequired,
  cameraZPosition: PropTypes.number.isRequired,
};

export default memo(STLViewer);
