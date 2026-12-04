import * as THREE from 'three';
import React, { memo, useRef } from 'react';
import PropTypes from 'prop-types';
import { useLoader } from 'react-three-fiber';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { useControl } from 'react-three-gui';

function STLModel({ file }) {
  const ref = useRef();
  const stlModel = useLoader(STLLoader, file);
  let middle = new THREE.Vector3();
  stlModel.computeBoundingBox();
  stlModel.boundingBox.getCenter(middle);
  stlModel.applyMatrix4(new THREE.Matrix4().makeTranslation(-middle.x, -middle.y, -middle.z));

  const color = useControl('Цвет', { type: 'color', value: '' });
  const emissive = useControl('Эмиссионный', { type: 'color', value: '#000000' });
  const roughness = useControl('Матовый', { type: 'number', min: 0, max: 1, value: 0.7 });
  const metalness = useControl('Металл', { type: 'number', min: 0, max: 1, value: 0.2 });
  const wireframe = useControl('Wireframe', { type: 'boolean' });

  return (
    <mesh geometry={stlModel} ref={ref}>
      <meshStandardMaterial attach="material" color={color} emissive={emissive} roughness={roughness} metalness={metalness} wireframe={wireframe} />
    </mesh>
  );
}

STLModel.propTypes = {
  file: PropTypes.string.isRequired,
};

export default memo(STLModel);
