import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import WaybackPage from './pages/WaybackPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/explore/:mode" element={<ExplorePage />} />
        <Route path="/wayback" element={<WaybackPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
