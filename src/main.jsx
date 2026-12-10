import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { logProductDemo } from './utils/debug.js';

logProductDemo();
createRoot(document.getElementById('root')).render(<App />);
