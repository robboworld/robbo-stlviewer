/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 */
import React, { useCallback, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import FilePicker from './components/FilePicker';
import Viewer from './components/Viewer';

function App({ texts }) {
  const [model, setModel] = useState(null);

  // The model lives in a blob: URL; free it when the learner picks another file.
  useEffect(() => () => model && URL.revokeObjectURL(model.url), [model]);

  const reset = useCallback(() => setModel(null), []);

  return model ? <Viewer model={model} texts={texts} onReset={reset} /> : <FilePicker texts={texts} onLoad={setModel} />;
}

App.propTypes = {
  texts: PropTypes.objectOf(PropTypes.string).isRequired,
};

export default App;
