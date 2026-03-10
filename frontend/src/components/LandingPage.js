import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            AI-Driven Real-Time Market Intelligence Platform
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Predict price fluctuations and tackle market instability in Israel.
            Empowering consumers, retailers, and policymakers with data-driven insights.
          </p>
          <Link
            to="/dashboard"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            Explore Dashboard
          </Link>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Challenge
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Israel's market faces significant price volatility affecting consumers,
              retailers, and economic stability. Without real-time insights and predictions,
              stakeholders struggle to make informed decisions.
            </p>
          </div>
        </div>
      </div>

      {/* Solution Features */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Solution
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-primary-600 text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Dashboard</h3>
              <p className="text-gray-600">
                Monitor daily and weekly price trends across food, fuel, and essential commodities
                with interactive charts and visualizations.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-primary-600 text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">AI Predictions</h3>
              <p className="text-gray-600">
                Get accurate 7-day price forecasts powered by machine learning algorithms
                to anticipate market fluctuations.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-primary-600 text-4xl mb-4">⚠️</div>
              <h3 className="text-xl font-semibold mb-2">Risk Assessment</h3>
              <p className="text-gray-600">
                Receive instant risk scores and alerts for abnormal price spikes,
                helping you stay ahead of market volatility.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* User Roles */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Built for Everyone
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Consumers</h3>
              <p className="text-gray-600">
                Set price alerts, track trends, and make informed purchasing decisions
                to save money and budget effectively.
              </p>
            </div>
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Retailers</h3>
              <p className="text-gray-600">
                Optimize inventory management and pricing strategies with predictive
                insights and market trend analysis.
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Policymakers</h3>
              <p className="text-gray-600">
                Monitor market stability, identify trends, and make data-driven policy
                decisions to ensure economic stability.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Explore our dashboard and see how AI can transform market intelligence.
          </p>
          <Link
            to="/dashboard"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

