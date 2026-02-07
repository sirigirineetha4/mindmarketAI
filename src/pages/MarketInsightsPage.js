import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const MarketInsightsPage = () => {
  const [inputs, setInputs] = useState({ 
    product: '', 
    region: 'Global', 
    audience: 'General' 
  });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!inputs.product) {
      toast.error('Please enter a product or industry');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/market-insights',
        inputs
      );

      setOutput(response.data.market_insights);
      toast.success('Insights generated!');
    } catch (error) {
      toast.error('Error generating insights. Please try again.');
      console.error(error);
    }
    setLoading(false);
  };

  const formatInsights = (text) => {
    if (!text) return null;

    const sections = text.split('\n\n').filter(s => s.trim());
    
    const icons = {
      'trend': '📈',
      'competitor': '🏆',
      'demand': '💰',
      'opportunity': '💡',
      'market': '🌍',
      'challenge': '⚠️',
      'growth': '🚀',
      'customer': '👥'
    };

    return sections.map((section, index) => {
      const lines = section.split('\n');
      const firstLine = lines[0].toLowerCase();
      
      let icon = '📊';
      Object.keys(icons).forEach(key => {
        if (firstLine.includes(key)) icon = icons[key];
      });

      if (lines.length > 1 && lines[0].includes(':')) {
        return (
          <div key={index} className="mb-6 bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-3xl mr-3">{icon}</span>
              {lines[0]}
            </h3>
            <div className="space-y-2 pl-12">
              {lines.slice(1).map((line, i) => (
                line.trim() && (
                  <div key={i} className="flex items-start">
                    {line.trim().startsWith('-') || line.trim().startsWith('•') ? (
                      <>
                        <span className="text-orange-500 font-bold mr-3 mt-1">▸</span>
                        <p className="text-gray-700 leading-relaxed flex-1">
                          {line.replace(/^[-•]\s*/, '')}
                        </p>
                      </>
                    ) : (
                      <p className="text-gray-700 leading-relaxed">{line}</p>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        );
      }
      
      return (
        <div key={index} className="mb-4 bg-white p-6 rounded-xl shadow-md">
          <p className="text-gray-700 leading-relaxed">{section}</p>
        </div>
      );
    });
  };

  const regions = [
    'Global', 'North America', 'Europe', 'Asia', 'Latin America', 
    'Middle East', 'Africa', 'United States', 'China', 'India'
  ];

  const audienceTypes = [
    'General', 'B2B', 'B2C', 'Enterprise', 'SMB', 'Consumers',
    'Millennials', 'Gen Z', 'Baby Boomers', 'Professionals'
  ];

  const examples = [
    {
      icon: '🤖',
      product: 'AI Chatbot Software',
      region: 'North America',
      audience: 'B2B',
      label: 'Tech/SaaS'
    },
    {
      icon: '🏋️',
      product: 'Fitness Equipment',
      region: 'Global',
      audience: 'Consumers',
      label: 'Consumer Goods'
    },
    {
      icon: '🌱',
      product: 'Sustainable Packaging',
      region: 'Europe',
      audience: 'Enterprise',
      label: 'B2B Services'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-2xl mb-4">
            <span className="text-6xl">📊</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            AI Market Insights Engine
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover market trends, competitor analysis, demand forecasting, and untapped opportunities powered by AI intelligence.
          </p>
        </div>

        {/* What You'll Discover */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-3xl mr-3">🔍</span>
            What You'll Discover
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Market Trends</h3>
              <p className="text-gray-600 text-sm">Current and emerging patterns</p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Competitors</h3>
              <p className="text-gray-600 text-sm">Key players and strategies</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Demand Analysis</h3>
              <p className="text-gray-600 text-sm">Market size and growth</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Opportunities</h3>
              <p className="text-gray-600 text-sm">Untapped market gaps</p>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Market Analysis Parameters</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product/Industry *
              </label>
              <input
                type="text"
                placeholder="e.g., AI Chatbot Software, Electric Vehicles, Organic Food"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                value={inputs.product}
                onChange={(e) => setInputs({ ...inputs, product: e.target.value })}
              />
              <p className="text-sm text-gray-500 mt-2">Enter the product or industry you want to analyze</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Target Region
                </label>
                <select
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  value={inputs.region}
                  onChange={(e) => setInputs({ ...inputs, region: e.target.value })}
                >
                  {regions.map((region, index) => (
                    <option key={index} value={region}>{region}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Target Audience
                </label>
                <select
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  value={inputs.audience}
                  onChange={(e) => setInputs({ ...inputs, audience: e.target.value })}
                >
                  {audienceTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-6 bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-orange-700 hover:to-red-700 transition shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Analyzing Market...
              </span>
            ) : (
              '🔍 Generate Market Insights'
            )}
          </button>
        </div>

        {/* Examples */}
        <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Industry Examples</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => setInputs({ 
                  product: example.product, 
                  region: example.region,
                  audience: example.audience 
                })}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-left transform hover:scale-105"
              >
                <div className="text-4xl mb-3">{example.icon}</div>
                <h3 className="font-bold text-gray-800 mb-2">{example.label}</h3>
                <p className="text-sm text-gray-600 mb-1">{example.product}</p>
                <div className="flex gap-2 mt-2">
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">{example.region}</span>
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">{example.audience}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Output */}
        {output && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-3 rounded-xl mr-3">
                  📊
                </span>
                Market Intelligence Report
              </h2>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(output);
                  toast.success('Copied to clipboard!');
                }}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </button>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-xl">
              <div className="mb-6 bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-90">Analyzing</p>
                    <p className="text-xl font-bold">{inputs.product}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90">Region: {inputs.region}</p>
                    <p className="text-sm opacity-90">Audience: {inputs.audience}</p>
                  </div>
                </div>
              </div>

              {formatInsights(output)}
            </div>

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-2">📈</span>
                  <h4 className="font-bold text-sm text-gray-700">Actionable</h4>
                </div>
                <p className="text-xs text-gray-600">Data-driven recommendations you can implement</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-2">🎯</span>
                  <h4 className="font-bold text-sm text-gray-700">Targeted</h4>
                </div>
                <p className="text-xs text-gray-600">Specific to your market and audience</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-2">⚡</span>
                  <h4 className="font-bold text-sm text-gray-700">Current</h4>
                </div>
                <p className="text-xs text-gray-600">Based on latest market trends and data</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-sm text-gray-700 flex items-start">
                <svg className="w-5 h-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  <strong>Next Steps:</strong> Use these insights to refine your product positioning, identify competitive advantages, and discover new market opportunities.
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Value Props */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">🌍</div>
            <h3 className="font-bold text-gray-800 mb-2">Global Coverage</h3>
            <p className="text-gray-600 text-sm">Insights from markets worldwide</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">🔄</div>
            <h3 className="font-bold text-gray-800 mb-2">Real-Time Data</h3>
            <p className="text-gray-600 text-sm">Analysis based on current trends</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">💼</div>
            <h3 className="font-bold text-gray-800 mb-2">Industry Expertise</h3>
            <p className="text-gray-600 text-sm">Insights across 50+ industries</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketInsightsPage;