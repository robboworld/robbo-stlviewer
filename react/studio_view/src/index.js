import React from 'react';
import { render } from 'react-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App';

// const callback = (data) => {
//     console.log(data);
// }
// render(<React.StrictMode> <App callback={callback} isFetched={true}/> </React.StrictMode>, document.getElementById('root'));
window.startRobboSTLViewerEditor = (element, callback, isFetched) => { render(<React.StrictMode> <App callback={callback} isFetched={isFetched}/> </React.StrictMode>, element) };
