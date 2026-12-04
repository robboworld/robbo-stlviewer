/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 */
import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { Vector3 } from 'three';
import { useLoader } from 'react-three-fiber';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';

function Model({ url, settings }) {
  const loaded = useLoader(STLLoader, url);

  // Centre a copy, so the cached geometry is not shifted again on every render.
  const geometry = useMemo(() => {
    const centred = loaded.clone();
    centred.computeBoundingBox();
    const middle = centred.boundingBox.getCenter(new Vector3());
    centred.translate(-middle.x, -middle.y, -middle.z);
    return centred;
  }, [loaded]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        attach="material"
        color={settings.color}
        emissive={settings.glow}
        roughness={settings.roughness}
        metalness={settings.metalness}
        wireframe={settings.wireframe}
      />
    </mesh>
  );
}

Model.propTypes = {
  url: PropTypes.string.isRequired,
  settings: PropTypes.shape({
    color: PropTypes.string,
    glow: PropTypes.string,
    roughness: PropTypes.number,
    metalness: PropTypes.number,
    wireframe: PropTypes.bool,
  }).isRequired,
};

export default Model;
