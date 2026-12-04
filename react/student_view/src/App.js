import React, { useCallback, useState } from 'react';
import File from './bus/file';
import STLViewer from './bus/STLViewer';
import { Button } from 'react-bootstrap';

const initialState = {
  isViewAddFile: true,
  file: null,
  cameraZPosition: 0,
  color: 'transparent',
};

function App() {
  const [state, setState] = useState(initialState);

  const getBufferGeometry = useCallback((file, cameraZPosition) => {
    setState(prevState => ({ ...prevState, isViewAddFile: false, file, cameraZPosition }));
  }, []);

  return (
    <div className="robbo-stl-app" style={{ background: 'radial-gradient(circle, rgba(42,42,42,1) 0%, rgba(98,99,106,1) 100%)' }}>
      {!state.isViewAddFile && <STLViewer {...state} />}
      {state.isViewAddFile && <File getBufferGeometry={getBufferGeometry} />}

      {!state.isViewAddFile && (
        <Button
          className="position-absolute"
          variant="outline-light"
          style={{ bottom: 0, left: 0, fontSize: '16px' }}
          onClick={() => setState(prevState => ({ ...prevState, ...initialState }))}
        >
          Очистить
        </Button>
      )}
    </div>
  );
}

export default App;
