/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * The same light set as the Koa version. Since three.js r155 lights are physical:
 * intensities are multiplied by π and the point lights do not fade with distance
 * (decay 0), which keeps the model as bright as before.
 */
const PI = Math.PI;

export default function Lights({ intensity }) {
  return (
    <>
      <ambientLight intensity={intensity * PI} />
      <directionalLight position={[-8, 12, 8]} intensity={PI} />
      <pointLight position={[0, -10, -20]} intensity={0.5 * PI} decay={0} />
      <pointLight position={[0, -10, 20]} intensity={0.3 * PI} decay={0} />
    </>
  );
}
