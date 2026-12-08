// Entry point (React 16 style: ReactDOM.render, not createRoot)
import React from 'react';
import ReactDOM from 'react-dom';
import 'bootstrap/dist/css/bootstrap.min.css'; // styles for the react-bootstrap dropdown
import App from './App';

// Mounts <App /> into the <div id="root"> in public/index.html
ReactDOM.render(<App />, document.getElementById('root'));
