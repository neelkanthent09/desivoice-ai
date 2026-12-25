import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Android APK / PWA के लिए Service Worker चालू करें
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
