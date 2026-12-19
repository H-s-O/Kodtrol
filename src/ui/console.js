import domready from 'domready';
import React from 'react';
import { createRoot } from 'react-dom/client';

import ConsoleWindow from './js/ConsoleWindow';

domready(() => {
  createRoot(
    document.getElementById('kodtrol-ui-root')
  )
    .render(
      <ConsoleWindow />
    );
});

// Hack to disable annoying spacebar scroll behavior
// @see https://stackoverflow.com/a/22559917
window.addEventListener('keydown', (e) => {
  if (e.keyCode === 32 && e.target === document.body) {
    e.preventDefault();
  }
});
