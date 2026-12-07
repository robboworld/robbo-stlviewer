/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 */
import { useCallback, useEffect, useState } from 'react';
import FilePicker from './components/FilePicker';
import Viewer from './components/Viewer';

export default function App({ texts }) {
  const [model, setModel] = useState(null);

  // The model lives in a blob: URL; free it when the learner picks another file.
  useEffect(() => () => model && URL.revokeObjectURL(model.url), [model]);

  const reset = useCallback(() => setModel(null), []);

  return model ? <Viewer model={model} texts={texts} onReset={reset} /> : <FilePicker texts={texts} onLoad={setModel} />;
}
