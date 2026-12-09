import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './os/design/tokens.css';
import './os/components/desktop-chrome.css';
import './os/components/mobile-experience.css';
import './os/design/system-feedback.css';
import './os/components/design-system.css';

const root = document.getElementById('root');
const application = <React.StrictMode><App initialPath={window.location.pathname + window.location.search} /></React.StrictMode>;

if (root.hasChildNodes()) {
  hydrateRoot(root, application);
} else {
  createRoot(root).render(application);
}
