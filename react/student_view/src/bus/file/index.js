import React, { memo, useEffect } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { useDropzone } from 'react-dropzone';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';

import './file.css';

function File({ getBufferGeometry }) {
  const { acceptedFiles, getRootProps, getInputProps, isDragActive } = useDropzone();

  useEffect(() => {
    if (acceptedFiles && !acceptedFiles.length) return;
    const objectURL = URL.createObjectURL(acceptedFiles[0]);

    new STLLoader().load(objectURL, geometry => {
      geometry.computeBoundingBox();

      const largestDimension = Math.max(geometry.boundingBox.max.x, geometry.boundingBox.max.y, geometry.boundingBox.max.z);

      getBufferGeometry(objectURL, largestDimension);
    });
  }, [acceptedFiles, getBufferGeometry]);

  const borderStyle = classNames('robbo-stl-viewer__dropzone bg-dark text-white', {
    'border-primary': isDragActive,
  });

  return (
    <div className="robbo-stl-viewer__box position-absolute d-flex w-100 h-100 p-2">
      <div {...getRootProps({ className: borderStyle })}>
        <input {...getInputProps()} />
        <p className="m-auto text-center robbo-stl-viewer__text">
          Кликните или перетащите <br />
          для добавления файла
        </p>
      </div>
    </div>
  );
}

File.propTypes = {
  getBufferGeometry: PropTypes.func.isRequired,
};

export default memo(File);
