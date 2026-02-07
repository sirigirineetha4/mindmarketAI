import React from 'react';
import { Link } from 'react-router-dom';
import Analytics from '../components/Analytics';

const HomePage = () => {
  const features = [
    {
      icon: '🎯',
      title: 'Campaign Generator',
      description: 'Create data-driven marketing campaigns tailored to your target audience and budget.',
      link: '/campaign-generator',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '💼',
      title: 'Sales Pitch Generator',
      description: 'Generate persuasive sales pitches that resonate with your specific customer segments.',
      link: '/sales-pitch',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '📊',
      title: 'Market Insights',
      description: 'Discover trends, competitors, and opportunities in your industry with AI analysis.',
      link: '/market-insights',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: '⚡',
      title: 'Lead Scoring',
      description: 'Predict customer conversion probability using advanced AI-powered scoring algorithms.',
      link: '/lead-scoring',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Campaigns Generated' },
    { number: '95%', label: 'Accuracy Rate' },
    { number: '50+', label: 'Industries Covered' },
    { number: '24/7', label: 'AI Availability' }
  ];

  const benefits = [
    {
      icon: '🚀',
      title: 'Accelerate Growth',
      description: 'Launch campaigns 10x faster with AI-powered automation and insights.'
    },
    {
      icon: '💰',
      title: 'Reduce Costs',
      description: 'Save thousands on marketing research and content creation expenses.'
    },
    {
      icon: '🎯',
      title: 'Precision Targeting',
      description: 'Reach the right audience with data-driven targeting recommendations.'
    },
    {
      icon: '📈',
      title: 'Boost Conversions',
      description: 'Increase conversion rates with optimized messaging and lead scoring.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              AI-Powered Marketing Intelligence Platform
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Transform your marketing strategy with cutting-edge artificial intelligence. Generate campaigns, analyze markets, and score leads with unprecedented accuracy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/features"
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                Explore Features
              </Link>
              <Link
                to="/campaign-generator"
                className="bg-blue-500/30 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-500/50 transition shadow-xl"
              >
                Try It Free
              </Link>
            </div>

            {/* Animated Illustration */}
            <div className="relative">
              <div className="w-72 h-72 mx-auto bg-white/10 backdrop-blur-lg rounded-3xl flex items-center justify-center shadow-2xl border border-white/20">
                <div className="text-8xl animate-pulse">🧠</div>
              </div>
              <div className="absolute top-10 left-1/4 w-16 h-16 bg-yellow-400 rounded-full blur-xl animate-bounce"></div>
              <div className="absolute bottom-10 right-1/4 w-20 h-20 bg-pink-400 rounded-full blur-xl animate-bounce delay-100"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About MarketMind Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About MarketMind AI
            </h2>
            <p className="text-xl text-gray-700 text-center mb-12 leading-relaxed">
              MarketMind AI is a revolutionary marketing intelligence platform that leverages advanced artificial intelligence to transform how businesses approach marketing. Our platform combines machine learning, natural language processing, and predictive analytics to deliver actionable insights that drive real results.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">🎯 Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To democratize access to enterprise-level marketing intelligence, enabling businesses of all sizes to compete effectively in the digital marketplace through AI-powered insights and automation.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">⚡ Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To become the world's leading AI marketing platform, empowering millions of businesses to make data-driven decisions and achieve unprecedented growth through intelligent automation.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-2xl shadow-xl text-white">
              <h3 className="text-2xl font-bold mb-4">🚀 Why Choose MarketMind?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Powered by state-of-the-art AI models trained on millions of successful campaigns</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Real-time market analysis and competitive intelligence</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Predictive lead scoring with up to 95% accuracy</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span className="text-lg">Intuitive interface designed for marketers, not data scientists</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Powerful AI Features
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Everything you need to supercharge your marketing strategy
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-transparent hover:scale-105"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {feature.description}
                </p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                  Try it now
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Transform Your Marketing
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Dashboard Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Real-Time Analytics Dashboard
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Track your marketing performance at a glance
          </p>
          <div className="max-w-6xl mx-auto">
            <Analytics />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Marketing?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Join thousands of businesses already using MarketMind AI to drive growth and increase conversions.
          </p>
          <Link
            to="/campaign-generator"
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition shadow-2xl hover:shadow-3xl transform hover:scale-105"
          >
            Get Started Now - It's Free!
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;