import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import CampaignPage from './pages/CampaignPage';
import SalesPitchPage from './pages/SalesPitchPage';
import MarketInsightsPage from './pages/MarketInsightsPage';
import LeadScoringPage from './pages/LeadScoringPage';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 font-sans">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/campaign-generator" element={<CampaignPage />} />
          <Route path="/sales-pitch" element={<SalesPitchPage />} />
          <Route path="/market-insights" element={<MarketInsightsPage />} />
          <Route path="/lead-scoring" element={<LeadScoringPage />} />
        </Routes>

        <Footer />
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;