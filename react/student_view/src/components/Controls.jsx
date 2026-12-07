/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * Turn the model with a mouse, pen or finger, zoom with the wheel or a pinch; no
 * panning, as in the Koa version. three.js's own OrbitControls, so the bundle does
 * not need @react-three/drei and its dozens of dependencies for this one helper.
 */
import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function Controls() {
  const camera = useThree(state => state.camera);
  const domElement = useThree(state => state.gl.domElement);
  const controls = useRef(null);

  useEffect(() => {
    const orbit = new OrbitControls(camera, domElement);
    orbit.enablePan = false;
    orbit.enableDamping = true;
    controls.current = orbit;
    return () => {
      orbit.dispose();
      controls.current = null;
    };
  }, [camera, domElement]);

  // Damping eases the turn out after the pointer is released; it needs an update every frame.
  useFrame(() => controls.current && controls.current.update());

  return null;
}
