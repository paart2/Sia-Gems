import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root');
if (root.hasChildNodes() && !window.location.search) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
