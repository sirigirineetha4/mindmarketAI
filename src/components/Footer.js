import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-blue-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
                <span className="text-2xl">🧠</span>
              </div>
              <span className="text-xl font-bold">MarketMind AI</span>
            </div>
            <p className="text-gray-300 text-sm">
              Empowering businesses with AI-driven marketing intelligence and insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link to="/features" className="hover:text-blue-400">Features</Link></li>
              <li><Link to="/campaign-generator" className="hover:text-blue-400">Campaign Generator</Link></li>
              <li><Link to="/lead-scoring" className="hover:text-blue-400">Lead Scoring</Link></li>
            </ul>
          </div>

          {/* AI Tools */}
          <div>
            <h3 className="font-bold text-lg mb-4">AI Tools</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link to="/sales-pitch" className="hover:text-blue-400">Sales Pitch</Link></li>
              <li><Link to="/market-insights" className="hover:text-blue-400">Market Insights</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-lg mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
          © 2026 MarketMind AI. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
