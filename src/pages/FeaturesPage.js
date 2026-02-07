import React from 'react';
import { Link } from 'react-router-dom';

const FeaturesPage = () => {
  const mainFeatures = [
    {
      icon: '🎯',
      title: 'AI Campaign Generator',
      description: 'Create comprehensive marketing campaigns in minutes with AI-powered automation.',
      features: [
        'Multi-channel campaign strategies',
        'Budget optimization recommendations',
        'Target audience segmentation',
        'Platform-specific content adaptation',
        'Campaign timeline planning',
        'ROI prediction modeling'
      ],
      link: '/campaign-generator',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '💼',
      title: 'Sales Pitch Generator',
      description: 'Generate compelling, personalized sales pitches that convert prospects into customers.',
      features: [
        'Customer persona analysis',
        'Pain point identification',
        'Value proposition crafting',
        'Objection handling scripts',
        'Call-to-action optimization',
        'Industry-specific language'
      ],
      link: '/sales-pitch',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: '📊',
      title: 'Market Insights Engine',
      description: 'Gain deep market intelligence with AI-driven analysis of trends, competitors, and opportunities.',
      features: [
        'Real-time trend analysis',
        'Competitive landscape mapping',
        'Demand forecasting',
        'Market gap identification',
        'Consumer sentiment analysis',
        'Industry benchmark data'
      ],
      link: '/market-insights',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: '⚡',
      title: 'Predictive Lead Scoring',
      description: 'Prioritize your sales efforts with AI-powered lead scoring and conversion prediction.',
      features: [
        'Multi-factor scoring algorithm',
        'Conversion probability calculation',
        'Lead quality categorization',
        'Behavioral pattern analysis',
        'Real-time score updates',
        'Custom scoring criteria'
      ],
      link: '/lead-scoring',
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const technicalFeatures = [
    {
      icon: '🤖',
      title: 'Advanced AI Models',
      description: 'Powered by state-of-the-art language models trained on millions of successful marketing campaigns.'
    },
    {
      icon: '🔒',
      title: 'Data Security',
      description: 'Enterprise-grade security with encrypted data storage and compliance with global privacy standards.'
    },
    {
      icon: '⚙️',
      title: 'Easy Integration',
      description: 'Seamless integration with your existing marketing tools and CRM systems via robust APIs.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Access MarketMind from any device - desktop, tablet, or mobile with full functionality.'
    },
    {
      icon: '🎨',
      title: 'Customizable Output',
      description: 'Tailor AI-generated content to match your brand voice, style, and messaging guidelines.'
    },
    {
      icon: '📈',
      title: 'Analytics & Reporting',
      description: 'Comprehensive dashboards and reports to track performance and measure campaign effectiveness.'
    }
  ];

  const useCases = [
    {
      industry: '🛍️ E-Commerce',
      scenarios: [
        'Product launch campaigns',
        'Seasonal promotion planning',
        'Customer retention strategies',
        'Abandoned cart recovery'
      ]
    },
    {
      industry: '💻 SaaS',
      scenarios: [
        'Free trial conversion campaigns',
        'Feature announcement messaging',
        'Customer onboarding sequences',
        'Upsell opportunity identification'
      ]
    },
    {
      industry: '🏢 B2B Services',
      scenarios: [
        'Enterprise sales pitches',
        'Industry-specific targeting',
        'Account-based marketing',
        'Partnership development'
      ]
    },
    {
      industry: '🎓 Education',
      scenarios: [
        'Student recruitment campaigns',
        'Course promotion strategies',
        'Alumni engagement programs',
        'Event marketing automation'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Powerful Features for Modern Marketing
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Discover how MarketMind AI's comprehensive suite of tools can revolutionize your marketing strategy and drive measurable results.
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Core AI Features
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Four powerful tools working together to supercharge your marketing
          </p>

          <div className="space-y-12 max-w-6xl mx-auto">
            {mainFeatures.map((feature, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-xl overflow-hidden ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex flex-col md:flex`}
              >
                <div className={`md:w-2/5 bg-gradient-to-br ${feature.gradient} p-12 flex items-center justify-center`}>
                  <div className="text-center text-white">
                    <div className="text-8xl mb-4">{feature.icon}</div>
                    <h3 className="text-3xl font-bold">{feature.title}</h3>
                  </div>
                </div>

                <div className="md:w-3/5 p-8 md:p-12">
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  <h4 className="font-bold text-gray-800 mb-4 text-lg">Key Capabilities:</h4>
                  <ul className="space-y-3 mb-8">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={feature.link}
                    className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${feature.gradient} text-white rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105`}
                  >
                    Try {feature.title}
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Technical Excellence
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Built on cutting-edge technology for reliability and performance
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {technicalFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Industry Use Cases
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Tailored solutions for every industry
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">{useCase.industry}</h3>
                <ul className="space-y-3">
                  {useCase.scenarios.map((scenario, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">{scenario}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Why MarketMind Stands Out
          </h2>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <tr>
                  <th className="py-4 px-6 text-left">Feature</th>
                  <th className="py-4 px-6 text-center">MarketMind AI</th>
                  <th className="py-4 px-6 text-center">Traditional Tools</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-blue-50 transition">
                  <td className="py-4 px-6 font-medium">AI-Powered Generation</td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-green-500 text-2xl">✓</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-red-500 text-2xl">✗</span>
                  </td>
                </tr>
                <tr className="hover:bg-blue-50 transition">
                  <td className="py-4 px-6 font-medium">Real-time Market Insights</td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-green-500 text-2xl">✓</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-red-500 text-2xl">✗</span>
                  </td>
                </tr>
                <tr className="hover:bg-blue-50 transition">
                  <td className="py-4 px-6 font-medium">Predictive Lead Scoring</td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-green-500 text-2xl">✓</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="text-orange-500 text-2xl">~</span>
                  </td>
                </tr>
                <tr className="hover:bg-blue-50 transition">
                  <td className="py-4 px-6 font-medium">Setup Time</td>
                  <td className="py-4 px-6 text-center text-green-600 font-semibold">Minutes</td>
                  <td className="py-4 px-6 text-center text-gray-600">Days/Weeks</td>
                </tr>
                <tr className="hover:bg-blue-50 transition">
                  <td className="py-4 px-6 font-medium">Cost</td>
                  <td className="py-4 px-6 text-center text-green-600 font-semibold">Affordable</td>
                  <td className="py-4 px-6 text-center text-gray-600">Expensive</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience the Power of AI Marketing
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Start leveraging these powerful features today and transform your marketing results.
          </p>
          <Link
            to="/campaign-generator"
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition shadow-2xl transform hover:scale-105"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;