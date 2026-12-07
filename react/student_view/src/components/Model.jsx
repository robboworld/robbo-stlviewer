/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 */
import { useEffect, useMemo } from 'react';
import { Vector3 } from 'three';
import { useLoader } from '@react-three/fiber';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';

export default function Model({ url, settings }) {
  const loaded = useLoader(STLLoader, url);

  // Centre a copy, so the cached geometry is not shifted again on every render.
  const geometry = useMemo(() => {
    const centred = loaded.clone();
    centred.computeBoundingBox();
    const middle = centred.boundingBox.getCenter(new Vector3());
    centred.translate(-middle.x, -middle.y, -middle.z);
    return centred;
  }, [loaded]);

  // Free the GPU copy when the learner opens another file.
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={settings.color}
        emissive={settings.glow}
        roughness={settings.roughness}
        metalness={settings.metalness}
        wireframe={settings.wireframe}
      />
    </mesh>
  );
}
