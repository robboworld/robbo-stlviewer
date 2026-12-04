/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 */
import React, { Suspense, useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Canvas } from 'react-three-fiber';
import { OrbitControls } from 'drei';
import Model from './Model';
import Lights from './Lights';
import FloatingPanel from './FloatingPanel';
import SettingsPanel, { DEFAULT_SETTINGS } from './SettingsPanel';

// On a narrower stage (phones, narrow columns) the settings card would cover most
// of the model, so it goes under the model instead of floating over it.
const FLOAT_MIN_WIDTH = 640;

function useWidth(ref) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    setWidth(node.clientWidth);
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(entries => setWidth(entries[0].contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

function Viewer({ model, texts, onReset }) {
  const stageRef = useRef(null);
  const stageWidth = useWidth(stageRef);
  const floating = stageWidth >= FLOAT_MIN_WIDTH;
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [showSettings, setShowSettings] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // The model is centred at the origin, so 1.5 sizes away keeps it whole in the default 75° view.
  const camera = { position: [0, 0, model.size * 1.5], near: model.size / 100, far: model.size * 100 };

  const panel = showSettings && <SettingsPanel texts={texts} settings={settings} onChange={setSettings} />;

  return (
    <>
      <div className="robbo-stl__stage" ref={stageRef}>
        <div className="robbo-stl__canvas" role="img" aria-label={texts.viewerLabel}>
          <Canvas camera={camera}>
            <Lights intensity={settings.light} />
            <Suspense fallback={null}>
              <Model url={model.url} settings={settings} />
            </Suspense>
            <OrbitControls enablePan={false} />
          </Canvas>
        </div>
        <div className="robbo-stl__toolbar">
          <button type="button" className="robbo-stl__button" aria-expanded={showSettings} onClick={() => setShowSettings(!showSettings)}>
            {showSettings ? texts.hideSettings : texts.settings}
          </button>
          <button type="button" className="robbo-stl__button" onClick={onReset}>
            {texts.otherFile}
          </button>
        </div>
        {panel && floating && (
          <FloatingPanel title={texts.settings} stageRef={stageRef} stageWidth={stageWidth} offset={offset} onMove={setOffset}>
            {panel}
          </FloatingPanel>
        )}
      </div>
      {panel && !floating && <div className="robbo-stl__below">{panel}</div>}
    </>
  );
}

Viewer.propTypes = {
  model: PropTypes.shape({ url: PropTypes.string.isRequired, size: PropTypes.number.isRequired }).isRequired,
  texts: PropTypes.objectOf(PropTypes.string).isRequired,
  onReset: PropTypes.func.isRequired,
};

export default Viewer;
