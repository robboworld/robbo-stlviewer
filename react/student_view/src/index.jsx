/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * Entry point. The XBlock runtime calls window.StlViewerXBlock(runtime, element, args)
 * for every block on the page; each block gets its own React root.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import withDefaults from './texts';

import './index.css';

function mount(root, texts) {
  createRoot(root).render(
    <StrictMode>
      <App texts={withDefaults(texts)} />
    </StrictMode>,
  );
}

window.StlViewerXBlock = function StlViewerXBlock(runtime, element, args) {
  const block = element && element.jquery ? element[0] : element;
  const root = block && block.querySelector('.robbo-stl');
  if (root) mount(root, args && args.texts);
};

const devRoot = document.querySelector('#robbo-stl-dev .robbo-stl');
if (devRoot) mount(devRoot);
