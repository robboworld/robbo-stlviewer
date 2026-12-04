/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 */
import React from 'react';
import PropTypes from 'prop-types';

function Lights({ intensity }) {
  return (
    <>
      <ambientLight intensity={intensity} />
      <directionalLight position={[-8, 12, 8]} />
      <pointLight position={[0, -10, -20]} intensity={0.5} />
      <pointLight position={[0, -10, 20]} intensity={0.3} />
    </>
  );
}

Lights.propTypes = {
  intensity: PropTypes.number.isRequired,
};

export default Lights;
