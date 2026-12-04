/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 */
import React, { Suspense, useState } from 'react';
import PropTypes from 'prop-types';
import { Canvas } from 'react-three-fiber';
import { OrbitControls } from 'drei';
import Model from './Model';
import Lights from './Lights';
import SettingsPanel, { DEFAULT_SETTINGS } from './SettingsPanel';

function Viewer({ model, texts, onReset }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [showSettings, setShowSettings] = useState(false);

  // The model is centred at the origin, so 1.5 sizes away keeps it whole in the default 75° view.
  const camera = { position: [0, 0, model.size * 1.5], near: model.size / 100, far: model.size * 100 };

  return (
    <>
      <div className="robbo-stl__canvas" role="img" aria-label={texts.viewerLabel}>
        <Canvas camera={camera}>
          <Lights intensity={settings.light} />
          <Suspense fallback={null}>
            <Model url={model.url} settings={settings} />
          </Suspense>
          <OrbitControls enablePan={false} />
        </Canvas>
      </div>
      <div className="robbo-stl__overlay">
        <div className="robbo-stl__toolbar">
          <button type="button" className="robbo-stl__button" aria-expanded={showSettings} onClick={() => setShowSettings(!showSettings)}>
            {showSettings ? texts.hideSettings : texts.settings}
          </button>
          <button type="button" className="robbo-stl__button" onClick={onReset}>
            {texts.otherFile}
          </button>
        </div>
        {showSettings && <SettingsPanel texts={texts} settings={settings} onChange={setSettings} />}
      </div>
    </>
  );
}

Viewer.propTypes = {
  model: PropTypes.shape({ url: PropTypes.string.isRequired, size: PropTypes.number.isRequired }).isRequired,
  texts: PropTypes.objectOf(PropTypes.string).isRequired,
  onReset: PropTypes.func.isRequired,
};

export default Viewer;
