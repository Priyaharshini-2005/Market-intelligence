import React, { useState, useEffect } from 'react';
import PriceChart from './PriceChart';
import PredictionCard from './PredictionCard';
import RiskScoreCard from './RiskScoreCard';
import AlertCard from './AlertCard';
import { api } from '../services/api';

const Dashboard = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceData, setPriceData] = useState([]);
  const [predictions, setPredictions] = useState(null);
  const [riskScore, setRiskScore] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState({});

  useEffect(() => {
    loadCategories();
    loadDashboardData();
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [selectedCategory]);

  const loadCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data.categories || {});
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Load prices
      const prices = await api.getPrices(selectedCategory, 30);
      setPriceData(prices.data || []);

      // Load predictions
      const category = selectedCategory !== 'all' ? selectedCategory : 'food';
      const pred = await api.getPredictions(category);
      setPredictions(pred);

      // Load risk score
      const risk = await api.getRiskScore(category);
      setRiskScore(risk);

      // Load alerts
      const alertData = await api.getAlerts();
      setAlerts(alertData.alerts || []);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'food', label: 'Food' },
    { value: 'fuel', label: 'Fuel' },
    { value: 'essentials', label: 'Essentials' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Market Intelligence Dashboard
        </h1>
        <p className="text-gray-600">
          Real-time price monitoring and AI-powered predictions for Israel's market
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Filter by Category
        </label>
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setSelectedCategory(option.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === option.value
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading market data...</p>
        </div>
      ) : (
        <>
          {/* Risk Score and Alerts Row */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {riskScore && <RiskScoreCard riskScore={riskScore} />}
            <AlertCard alerts={alerts} />
          </div>

          {/* Predictions Row */}
          {predictions && (
            <div className="mb-6">
              <PredictionCard predictions={predictions} />
            </div>
          )}

          {/* Price Chart */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Price Trends (Last 30 Days)
            </h2>
            <PriceChart data={priceData} category={selectedCategory} />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;

