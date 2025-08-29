import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './main/App';
// 导入性能监控模块
import './main/performance-monitor';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);