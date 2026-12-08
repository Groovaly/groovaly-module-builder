import React from 'react';
import ReactDOM from 'react-dom/client';
import CobraApp from '../cobra/CobraApp';
import { SONS_ET_IMAGES_DHIER } from '../cobra/stores';
import '../styles.css';
import '../cobra/cobra.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CobraApp store={SONS_ET_IMAGES_DHIER} />
  </React.StrictMode>,
);
