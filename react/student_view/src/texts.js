/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * English fallbacks. The XBlock passes translated texts from Python
 * (stl_viewer.py, StlViewerXBlock.texts); keep the keys in sync.
 */
const DEFAULT_TEXTS = {
  dropTitle: 'Drop an STL file here or click to choose one',
  dropHint: 'The model opens only in your browser and is not uploaded to the course.',
  opening: 'Opening the model…',
  openError: 'Could not open this file. Choose a 3D model in STL format.',
  viewerLabel: '3D model. Drag to turn it, scroll to zoom.',
  settings: 'Settings',
  hideSettings: 'Hide settings',
  otherFile: 'Choose another file',
  light: 'Light',
  color: 'Color',
  glow: 'Glow',
  roughness: 'Roughness',
  metalness: 'Metalness',
  wireframe: 'Wireframe',
};

export default function withDefaults(texts) {
  return { ...DEFAULT_TEXTS, ...(texts || {}) };
}
