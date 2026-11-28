import { createRoot } from 'react-dom/client';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Missing root element');
const root = createRoot(rootElement);
const legacy = new URLSearchParams(window.location.search).get('version') === '2';
const load = legacy ? import('./legacy') : import('./v3/Korwin');
load.then(({ default: App }) => root.render(<App />)).catch((error) => {
  console.error('Korwyn failed to load', error);
  root.render(<p role="alert">Korwyn could not load. Refresh to try again.</p>);
});
