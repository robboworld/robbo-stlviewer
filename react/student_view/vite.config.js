/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * One self-contained script and one stylesheet with stable names, served by the
 * XBlock from stl_viewer/public (StlViewerXBlock.student_view). `npm run dev`
 * serves index.html for working on the view without Open edX.
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Library builds keep process.env for the consumer; the page has none, so pick React's production build here.
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: '../../stl_viewer/public',
    emptyOutDir: false,
    sourcemap: false,
    // Licences of every bundled package, shipped next to the bundle (see NOTICE).
    license: { fileName: 'stl-viewer.licenses.md' },
    lib: {
      entry: 'src/index.jsx',
      formats: ['iife'],
      name: 'RobboStlViewer',
      fileName: () => 'stl-viewer.js',
      cssFileName: 'stl-viewer',
    },
  },
});
