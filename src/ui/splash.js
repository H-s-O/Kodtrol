import domready from 'domready';
import React from 'react';
import { createRoot } from 'react-dom/client';

import SplashWindow from './js/SplashWindow';

domready(() => {
  createRoot(
    document.getElementById('kodtrol-ui-root')
  )
    .render(
      <SplashWindow />
    );
});
