import React from 'react';

const RiskScoreCard = ({ riskScore }) => {
  if (!riskScore) return null;

  const riskLevel = riskScore.risk_level || 'Medium';
  const score = riskScore.risk_score || 50;

  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'low':
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          border: 'border-green-500',
          bar: 'bg-green-500',
        };
      case 'medium':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-800',
          border: 'border-yellow-500',
          bar: 'bg-yellow-500',
        };
      case 'high':
        return {
          bg: 'bg-red-100',
          text: 'text-red-800',
          border: 'border-red-500',
          bar: 'bg-red-500',
        };
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          border: 'border-gray-500',
          bar: 'bg-gray-500',
        };
    }
  };

  const colors = getRiskColor(riskLevel);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Market Risk Assessment
      </h2>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Risk Level</span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${colors.bg} ${colors.text}`}
          >
            {riskLevel.toUpperCase()}
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
          <div
            className={`${colors.bar} h-4 rounded-full transition-all duration-500`}
            style={{ width: `${Math.min(score, 100)}%` }}
          ></div>
        </div>
        <div className="text-right text-sm text-gray-600">
          Risk Score: {score.toFixed(1)}/100
        </div>
      </div>

      <div className="space-y-2 mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Volatility:</span>
          <span className="font-medium text-gray-900">
            {(riskScore.volatility * 100).toFixed(2)}%
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">7-Day Change:</span>
          <span
            className={`font-medium ${
              riskScore.price_change_7d >= 0 ? 'text-red-600' : 'text-green-600'
            }`}
          >
            {riskScore.price_change_7d >= 0 ? '+' : ''}
            {riskScore.price_change_7d.toFixed(2)}%
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Category:</span>
          <span className="font-medium text-gray-900 capitalize">
            {riskScore.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RiskScoreCard;

