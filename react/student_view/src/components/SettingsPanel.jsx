/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * Look of the model. Replaces react-three-gui, whose control list was global
 * (two viewers on one page showed each other's settings) and whose panel was
 * position: fixed to the browser window.
 */
import { useId } from 'react';

export const DEFAULT_SETTINGS = {
  light: 0.2,
  color: '#ffffff',
  glow: '#000000',
  roughness: 0.7,
  metalness: 0.2,
  wireframe: false,
};

export default function SettingsPanel({ texts, settings, onChange }) {
  const prefix = useId();
  const set = (key, value) => onChange({ ...settings, [key]: value });

  const range = key => (
    <div className="robbo-stl__field" key={key}>
      <label htmlFor={`${prefix}-${key}`}>{texts[key]}</label>
      <input
        id={`${prefix}-${key}`}
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={settings[key]}
        onChange={event => set(key, Number(event.target.value))}
      />
      <output htmlFor={`${prefix}-${key}`}>{settings[key].toFixed(2)}</output>
    </div>
  );

  const color = key => (
    <div className="robbo-stl__field" key={key}>
      <label htmlFor={`${prefix}-${key}`}>{texts[key]}</label>
      <input id={`${prefix}-${key}`} type="color" value={settings[key]} onChange={event => set(key, event.target.value)} />
    </div>
  );

  return (
    <form className="robbo-stl__settings" onSubmit={event => event.preventDefault()}>
      {range('light')}
      {color('color')}
      {color('glow')}
      {range('roughness')}
      {range('metalness')}
      <div className="robbo-stl__field robbo-stl__field--check">
        <input id={`${prefix}-wireframe`} type="checkbox" checked={settings.wireframe} onChange={event => set('wireframe', event.target.checked)} />
        <label htmlFor={`${prefix}-wireframe`}>{texts.wireframe}</label>
      </div>
    </form>
  );
}
