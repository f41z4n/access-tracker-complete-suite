import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/login';
import ReviewPage from './pages/review';
import AnomaliesPage from './pages/anomalies';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<h1>Welcome to Access Tracker</h1>} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/review" element={<ReviewPage />} />
      <Route path="/anomalies" element={<AnomaliesPage />} />
    </Routes>
  </BrowserRouter>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
