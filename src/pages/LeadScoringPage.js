import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const LeadScoringPage = () => {
  const [inputs, setInputs] = useState({
    age: '',
    income: '',
    interest: 5,
    visits: ''
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!inputs.age || !inputs.income || !inputs.visits) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/lead-score',
        {
          age: parseInt(inputs.age),
          income: parseInt(inputs.income),
          interest: parseInt(inputs.interest),
          visits: parseInt(inputs.visits)
        }
      );

      setResult(response.data);
      toast.success('Lead score calculated!');
    } catch (error) {
      toast.error('Error predicting score. Please try again.');
      console.error(error);
    }
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 75) return 'from-green-500 to-emerald-500';
    if (score >= 45) return 'from-orange-500 to-yellow-500';
    return 'from-red-500 to-pink-500';
  };

  const getScoreBg = (score) => {
    if (score >= 75) return 'bg-green-50 border-green-200';
    if (score >= 45) return 'bg-orange-50 border-orange-200';
    return 'bg-red-50 border-red-200';
  };

  const getRecommendations = (score) => {
    if (score >= 75) {
      return [
        { icon: '🔥', text: 'High priority lead - Contact immediately', color: 'text-green-600' },
        { icon: '📞', text: 'Schedule demo or sales call within 24 hours', color: 'text-green-600' },
        { icon: '💎', text: 'Offer premium product tier or custom solution', color: 'text-green-600' },
        { icon: '⚡', text: 'Fast-track through sales pipeline', color: 'text-green-600' }
      ];
    } else if (score >= 45) {
      return [
        { icon: '📧', text: 'Nurture with targeted email campaign', color: 'text-orange-600' },
        { icon: '📚', text: 'Share case studies and educational content', color: 'text-orange-600' },
        { icon: '🎯', text: 'Retarget with personalized ads', color: 'text-orange-600' },
        { icon: '📊', text: 'Monitor engagement and re-score monthly', color: 'text-orange-600' }
      ];
    } else {
      return [
        { icon: '📰', text: 'Add to newsletter and drip campaign', color: 'text-red-600' },
        { icon: '🎓', text: 'Focus on brand awareness and education', color: 'text-red-600' },
        { icon: '⏰', text: 'Re-engage in 3-6 months', color: 'text-red-600' },
        { icon: '💡', text: 'Qualify further before investing resources', color: 'text-red-600' }
      ];
    }
  };

  const examples = [
    {
      icon: '🔥',
      label: 'Hot Lead',
      age: 32,
      income: 95000,
      interest: 9,
      visits: 15
    },
    {
      icon: '⚡',
      label: 'Medium Lead',
      age: 45,
      income: 60000,
      interest: 6,
      visits: 8
    },
    {
      icon: '❄️',
      label: 'Cold Lead',
      age: 55,
      income: 35000,
      interest: 3,
      visits: 2
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-2xl mb-4">
            <span className="text-6xl">⚡</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            AI Lead Scoring System
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Predict customer conversion probability with AI-powered scoring. Prioritize your sales efforts and maximize ROI.
          </p>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-3xl mr-3">🎯</span>
            How Lead Scoring Works
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">1️⃣</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Input Data</h3>
              <p className="text-gray-600 text-sm">Enter lead demographics and behavior</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">2️⃣</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">AI Analysis</h3>
              <p className="text-gray-600 text-sm">Multi-factor algorithm processes data</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">3️⃣</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Get Score</h3>
              <p className="text-gray-600 text-sm">Receive conversion probability (0-100%)</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">4️⃣</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Take Action</h3>
              <p className="text-gray-600 text-sm">Get personalized recommendations</p>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Lead Information</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Age *
              </label>
              <input
                type="number"
                placeholder="e.g., 35"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                value={inputs.age}
                onChange={(e) => setInputs({ ...inputs, age: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">Lead's age in years</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Annual Income ($) *
              </label>
              <input
                type="number"
                placeholder="e.g., 75000"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                value={inputs.income}
                onChange={(e) => setInputs({ ...inputs, income: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">Estimated annual income in USD</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Interest Level: {inputs.interest}/10
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="10"
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-500"
                  value={inputs.interest}
                  onChange={(e) => setInputs({ ...inputs, interest: e.target.value })}
                />
                <span className="text-2xl font-bold text-green-600 min-w-[3rem] text-center">
                  {inputs.interest}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Based on engagement signals (email opens, clicks, etc.)</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Website Visits (Last 30 Days) *
              </label>
              <input
                type="number"
                placeholder="e.g., 8"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                value={inputs.visits}
                onChange={(e) => setInputs({ ...inputs, visits: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">Number of website visits in the last month</p>
            </div>
          </div>

          <button
            onClick={handlePredict}
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Calculating Score...
              </span>
            ) : (
              '🎯 Calculate Lead Score'
            )}
          </button>
        </div>

        {/* Examples */}
        <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Try These Examples</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => setInputs({
                  age: example.age.toString(),
                  income: example.income.toString(),
                  interest: example.interest,
                  visits: example.visits.toString()
                })}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-left transform hover:scale-105"
              >
                <div className="text-4xl mb-3">{example.icon}</div>
                <h3 className="font-bold text-gray-800 mb-3">{example.label}</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>Age: {example.age}</p>
                  <p>Income: ${example.income.toLocaleString()}</p>
                  <p>Interest: {example.interest}/10</p>
                  <p>Visits: {example.visits}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Lead Score Results</h2>
            
            {/* Score Display */}
            <div className={`${getScoreBg(result.lead_score)} border-2 rounded-2xl p-8 mb-8`}>
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="#E5E7EB"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(result.lead_score / 100) * 502.4} 502.4`}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" className={result.lead_score >= 75 ? 'text-green-500' : result.lead_score >= 45 ? 'text-orange-500' : 'text-red-500'} stopColor="currentColor" />
                        <stop offset="100%" className={result.lead_score >= 75 ? 'text-emerald-500' : result.lead_score >= 45 ? 'text-yellow-500' : 'text-pink-500'} stopColor="currentColor" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className={`text-6xl font-bold bg-gradient-to-r ${getScoreColor(result.lead_score)} bg-clip-text text-transparent`}>
                      {result.lead_score}%
                    </div>
                    <div className="text-sm text-gray-600 font-semibold mt-1">
                      Conversion Score
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center mb-6">
                <div className={`inline-block px-6 py-3 bg-gradient-to-r ${getScoreColor(result.lead_score)} text-white rounded-full font-bold text-xl shadow-lg`}>
                  {result.category}
                </div>
                <p className="text-gray-700 mt-4 text-lg font-semibold">
                  {result.prediction}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div
                  className={`h-4 rounded-full transition-all duration-1000 bg-gradient-to-r ${getScoreColor(result.lead_score)}`}
                  style={{ width: `${result.lead_score}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="text-2xl mr-2">💡</span>
                Recommended Actions
              </h3>
              <div className="space-y-3">
                {getRecommendations(result.lead_score).map((rec, index) => (
                  <div key={index} className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                    <span className="text-2xl mr-3">{rec.icon}</span>
                    <p className={`${rec.color} font-medium`}>{rec.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Age Factor</span>
                  <span className="text-2xl">👤</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">{inputs.age}</p>
                <p className="text-xs text-gray-600 mt-1">years old</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Income Factor</span>
                  <span className="text-2xl">💰</span>
                </div>
                <p className="text-2xl font-bold text-green-600">${(parseInt(inputs.income) / 1000).toFixed(0)}K</p>
                <p className="text-xs text-gray-600 mt-1">annual income</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Interest Level</span>
                  <span className="text-2xl">⭐</span>
                </div>
                <p className="text-2xl font-bold text-purple-600">{inputs.interest}/10</p>
                <p className="text-xs text-gray-600 mt-1">engagement score</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Visits</span>
                  <span className="text-2xl">🔄</span>
                </div>
                <p className="text-2xl font-bold text-orange-600">{inputs.visits}</p>
                <p className="text-xs text-gray-600 mt-1">last 30 days</p>
              </div>
            </div>
          </div>
        )}

        {/* Benefits */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-bold text-gray-800 mb-2">Focus Resources</h3>
            <p className="text-gray-600 text-sm">Prioritize high-value leads for maximum ROI</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">📈</div>
            <h3 className="font-bold text-gray-800 mb-2">Increase Conversions</h3>
            <p className="text-gray-600 text-sm">Up to 95% accuracy in predicting purchases</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">💼</div>
            <h3 className="font-bold text-gray-800 mb-2">Sales Efficiency</h3>
            <p className="text-gray-600 text-sm">Reduce time wasted on low-quality leads</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadScoringPage;