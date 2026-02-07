import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const SalesPitchPage = () => {
  const [inputs, setInputs] = useState({ product: '', customerType: '' });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!inputs.product || !inputs.customerType) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/sales-pitch', {
        product: inputs.product,
        customer: inputs.customerType
      });

      setOutput(response.data.sales_pitch);
      toast.success('Sales pitch generated!');
    } catch (error) {
      toast.error('Error generating pitch. Please try again.');
      console.error(error);
    }
    setLoading(false);
  };

  const formatPitch = (text) => {
    if (!text) return null;

    const paragraphs = text.split('\n\n').filter(p => p.trim());
    
    return paragraphs.map((paragraph, index) => {
      if (paragraph.includes(':') && paragraph.split(':')[0].length < 50) {
        const [heading, ...content] = paragraph.split(':');
        return (
          <div key={index} className="mb-4">
            <h4 className="font-bold text-purple-600 text-lg mb-2 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-2 text-sm">💡</span>
              {heading.trim()}:
            </h4>
            <p className="text-gray-700 leading-relaxed pl-10">
              {content.join(':').trim()}
            </p>
          </div>
        );
      }
      
      return (
        <p key={index} className="text-gray-700 leading-relaxed mb-4">
          {paragraph}
        </p>
      );
    });
  };

  const customerTypes = [
    { value: 'B2B Enterprise Decision Maker', label: '🏢 B2B Enterprise', icon: '🏢' },
    { value: 'Small Business Owner', label: '💼 Small Business', icon: '💼' },
    { value: 'Individual Consumer', label: '👤 Individual', icon: '👤' },
    { value: 'Tech Enthusiast', label: '💻 Tech Savvy', icon: '💻' },
    { value: 'Budget-Conscious Shopper', label: '💰 Budget Conscious', icon: '💰' },
    { value: 'Luxury Buyer', label: '💎 Premium', icon: '💎' }
  ];

  const examples = [
    {
      icon: '💻',
      product: 'Cloud Storage Solution',
      customer: 'Small Business Owner',
      label: 'SaaS Product'
    },
    {
      icon: '🏋️',
      product: 'Premium Gym Membership',
      customer: 'Health-Conscious Professional',
      label: 'Service'
    },
    {
      icon: '📱',
      product: 'Productivity App',
      customer: 'Tech Enthusiast',
      label: 'App/Software'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl mb-4">
            <span className="text-6xl">💼</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI Sales Pitch Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Generate persuasive, personalized sales pitches that resonate with your target customers and drive conversions.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-3xl mr-3">🎯</span>
            Perfect Pitch Every Time
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🎭</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Personalized</h3>
              <p className="text-gray-600 text-sm">Tailored to customer type</p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💪</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Persuasive</h3>
              <p className="text-gray-600 text-sm">Psychology-backed copy</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Instant</h3>
              <p className="text-gray-600 text-sm">Ready in seconds</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">Professional</h3>
              <p className="text-gray-600 text-sm">Polished and ready</p>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Pitch Details</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product/Service Name *
              </label>
              <input
                type="text"
                placeholder="e.g., Cloud Storage Solution, Premium Gym Membership"
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                value={inputs.product}
                onChange={(e) => setInputs({ ...inputs, product: e.target.value })}
              />
              <p className="text-sm text-gray-500 mt-2">Be specific about what you're selling</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Customer Type *
              </label>
              <div className="grid md:grid-cols-3 gap-3 mb-3">
                {customerTypes.map((type, index) => (
                  <button
                    key={index}
                    onClick={() => setInputs({ ...inputs, customerType: type.value })}
                    className={`p-4 rounded-xl border-2 transition text-left ${
                      inputs.customerType === type.value
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{type.icon}</span>
                      <span className="font-medium text-gray-800">{type.label}</span>
                    </div>
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Or enter custom customer type..."
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                value={inputs.customerType}
                onChange={(e) => setInputs({ ...inputs, customerType: e.target.value })}
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Crafting Your Pitch...
              </span>
            ) : (
              '🚀 Generate Sales Pitch'
            )}
          </button>
        </div>

        {/* Examples */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Start Examples</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => setInputs({ product: example.product, customerType: example.customer })}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-left transform hover:scale-105"
              >
                <div className="text-4xl mb-3">{example.icon}</div>
                <h3 className="font-bold text-gray-800 mb-2">{example.label}</h3>
                <p className="text-sm text-gray-600 mb-1">{example.product}</p>
                <p className="text-sm text-purple-600 font-semibold">{example.customer}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Output */}
        {output && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-xl mr-3">
                  ✨
                </span>
                Your Winning Pitch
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
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl border-2 border-purple-100">
              <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">📝</span>
                  <h3 className="font-bold text-gray-800 text-lg">Your Sales Pitch</h3>
                </div>
                {formatPitch(output)}
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🎯</span>
                    <h4 className="font-bold text-sm text-gray-700">Hook</h4>
                  </div>
                  <p className="text-xs text-gray-600">Opens with attention-grabbing statement</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">💎</span>
                    <h4 className="font-bold text-sm text-gray-700">Value</h4>
                  </div>
                  <p className="text-xs text-gray-600">Highlights key benefits and ROI</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🚀</span>
                    <h4 className="font-bold text-sm text-gray-700">CTA</h4>
                  </div>
                  <p className="text-xs text-gray-600">Ends with clear next step</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-sm text-gray-700 flex items-start">
                <svg className="w-5 h-5 text-purple-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  <strong>Usage Tips:</strong> Practice this pitch, personalize it with specific numbers or examples from your product, and adjust the tone to match your brand voice.
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">💡 Sales Pitch Best Practices</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2 flex items-center">
                <span className="mr-2">✓</span> Do This
              </h3>
              <ul className="space-y-2 text-purple-100">
                <li>• Personalize for each customer segment</li>
                <li>• Focus on benefits, not features</li>
                <li>• Address pain points directly</li>
                <li>• Include social proof when possible</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2 flex items-center">
                <span className="mr-2">✗</span> Avoid This
              </h3>
              <ul className="space-y-2 text-purple-100">
                <li>• Using generic, one-size-fits-all pitches</li>
                <li>• Overwhelming with technical jargon</li>
                <li>• Talking only about yourself</li>
                <li>• Forgetting a clear call-to-action</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesPitchPage;