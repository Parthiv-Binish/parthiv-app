import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { getMeta } from './App.jsx';

export function render(pathname) {
  return renderToString(<App initialPath={pathname} />);
}

export { getMeta };
