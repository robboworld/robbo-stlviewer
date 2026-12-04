/**
 * Copyright (C) 2020-2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo STL viewer XBlock. See NOTICE at repository root.
 *
 * Drop zone: the file never leaves the browser. It is parsed once here to check
 * that it is a usable STL and to measure it, then handed to the viewer as a blob: URL.
 */
import React, { useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import { useDropzone } from 'react-dropzone';
import { Vector3 } from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';

const isStl = file => /\.stl$/i.test(file.name);

function FilePicker({ texts, onLoad }) {
  const [state, setState] = useState('idle'); // idle | opening | error

  const onDrop = useCallback(
    (accepted, rejected) => {
      // Several files dropped at once are all "rejected" (multiple: false); open the
      // first STL among them, as the Koa version did.
      const file = accepted.concat(rejected.map(r => r.file)).find(isStl);
      if (!file) {
        setState('error');
        return;
      }
      setState('opening');
      const url = URL.createObjectURL(file);
      const fail = () => {
        URL.revokeObjectURL(url);
        setState('error');
      };
      new STLLoader().load(
        url,
        geometry => {
          const position = geometry.getAttribute('position');
          if (!position || !position.count) return fail();
          geometry.computeBoundingBox();
          const size = geometry.boundingBox.getSize(new Vector3());
          const largest = Math.max(size.x, size.y, size.z);
          if (!Number.isFinite(largest) || largest <= 0) return fail();
          onLoad({ url, size: largest });
        },
        undefined,
        fail,
      );
    },
    [onLoad],
  );

  // No `accept` filter: phone file pickers map it to file types, and STL is unknown to
  // many of them, which can make the learner's model impossible to pick. The name is
  // checked in onDrop instead.
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, multiple: false, disabled: state === 'opening' });

  const className = ['robbo-stl__drop', isDragActive && 'robbo-stl__drop--active'].filter(Boolean).join(' ');

  return (
    <div className="robbo-stl__stage">
      <div {...getRootProps({ className })}>
        <input {...getInputProps()} />
        <p className="robbo-stl__drop-title">{state === 'opening' ? texts.opening : texts.dropTitle}</p>
        {state === 'error' && (
          <p className="robbo-stl__error" role="alert">
            {texts.openError}
          </p>
        )}
        <p className="robbo-stl__drop-hint">{texts.dropHint}</p>
      </div>
    </div>
  );
}

FilePicker.propTypes = {
  texts: PropTypes.objectOf(PropTypes.string).isRequired,
  onLoad: PropTypes.func.isRequired,
};

export default FilePicker;
