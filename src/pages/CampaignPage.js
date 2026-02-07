import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const CampaignPage = () => {
  const [inputs, setInputs] = useState({ 
    product: '', 
    audience: '', 
    budget: '',
    region: 'Global' 
  });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!inputs.product || !inputs.audience || !inputs.budget) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/generate-campaign',
        inputs
      );

      setOutput(response.data.campaign_output);
      toast.success('Campaign generated successfully!');
    } catch (error) {
      toast.error('Error generating campaign. Please try again.');
      console.error(error);
    }
    setLoading(false);
  };

  const formatOutput = (text) => {
    if (!text) return null;

    const sections = text.split('\n\n');
    
    return sections.map((section, index) => {
      const lines = section.split('\n');
      const isHeading = lines[0].includes(':') || lines[0].match(/^[A-Z][^.!?]*$/);
      
      if (isHeading && lines.length > 1) {
        return (
          <div key={index} className="mb-6">
            <h3 className="text-xl font-bold text-blue-600 mb-3 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">📌</span>
              {lines[0]}
            </h3>
            <div className="pl-14 space-y-2">
              {lines.slice(1).map((line, i) => (
                line.trim() && (
                  <p key={i} className="text-gray-700 leading-relaxed flex items-start">
                    {line.trim().startsWith('-') || line.trim().startsWith('•') ? (
                      <>
                        <span className="text-blue-500 mr-2">•</span>
                        <span>{line.replace(/^[-•]\s*/, '')}</span>
                      </>
                    ) : (
                      <span>{line}</span>
                    )}
                  </p>
                )
              ))}
            </div>
          </div>
        );
      }
      
      return (
        <p key={index} className="mb-4 text-gray-700 leading-relaxed">
          {section}
        </p>
      );
    });
  };

  const examples = [
    {
      icon: '📱',
      title: 'Tech Product Launch',
      product: 'Smart Fitness Watch',
      audience: 'Health-conscious millennials',
      budget: '$10,000'
    },
    {
      icon: '☕',
      title: 'Local Business',
      product: 'Artisan Coffee Shop',
      audience: 'Young professionals',
      budget: '$3,000'
    },
    {
      icon: '🎓',
      title: 'Online Course',
      product: 'Digital Marketing Bootcamp',
      audience: 'Career switchers',
      budget: '$5,000'
    }
  ];

  const loadExample = (example) => {
    setInputs({
      product: example.product,
      audience: example.audience,
      budget: example.budget,
      region: 'Global'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-2xl mb-4">
            <span className="text-6xl">🎯</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            AI Campaign Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Create comprehensive, data-driven marketing campaigns tailored to your product, audience, and budget in seconds.
          </p>
        </div>

        {/* What You'll Get */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-3xl mr-3">✨</span>
            What You'll Get
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Campaign Strategy</h3>
                <p className="text-gray-600 text-sm">Complete marketing strategy with objectives and KPIs</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Content Ideas</h3>
                <p className="text-gray-600 text-sm">Channel-specific content recommendations</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Budget Allocation</h3>
                <p className="text-gray-600 text-sm">Optimized budget distribution across channels</p>
              </div>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Campaign Details</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product/Service Name *
              </label>
              <input
                type="text"
                placeholder="e.g., Smart Fitness Watch"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                value={inputs.product}
                onChange={(e) => setInputs({ ...inputs, product: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Target Audience *
              </label>
              <input
                type="text"
                placeholder="e.g., Health-conscious millennials"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                value={inputs.audience}
                onChange={(e) => setInputs({ ...inputs, audience: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Budget *
              </label>
              <input
                type="text"
                placeholder="e.g., $10,000"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                value={inputs.budget}
                onChange={(e) => setInputs({ ...inputs, budget: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Target Region
              </label>
              <select
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                value={inputs.region}
                onChange={(e) => setInputs({ ...inputs, region: e.target.value })}
              >
                <option value="Global">Global</option>
                <option value="North America">North America</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="Latin America">Latin America</option>
                <option value="Middle East">Middle East</option>
                <option value="Africa">Africa</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-cyan-700 transition shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating Campaign...
              </span>
            ) : (
              '🚀 Generate Campaign Strategy'
            )}
          </button>
        </div>

        {/* Examples */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Try These Examples</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => loadExample(example)}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-left transform hover:scale-105"
              >
                <div className="text-4xl mb-3">{example.icon}</div>
                <h3 className="font-bold text-gray-800 mb-2">{example.title}</h3>
                <p className="text-sm text-gray-600 mb-1">{example.product}</p>
                <p className="text-sm text-blue-600 font-semibold">{example.budget}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Output */}
        {output && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-xl mr-3">
                  📊
                </span>
                Your Campaign Strategy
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
            
            <div className="prose max-w-none bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-100">
              {formatOutput(output)}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-700 flex items-start">
                <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  <strong>Pro Tip:</strong> Use this campaign strategy as a foundation and customize it based on your specific brand voice and business goals.
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Benefits */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-gray-800 mb-2">Lightning Fast</h3>
            <p className="text-gray-600 text-sm">Get complete campaigns in seconds, not weeks</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-bold text-gray-800 mb-2">Data-Driven</h3>
            <p className="text-gray-600 text-sm">Based on proven marketing strategies and best practices</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="font-bold text-gray-800 mb-2">Cost Effective</h3>
            <p className="text-gray-600 text-sm">Save thousands on agency fees and consultants</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignPage;