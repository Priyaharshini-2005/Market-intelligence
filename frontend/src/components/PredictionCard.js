import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const PredictionCard = ({ predictions }) => {
  if (!predictions || !predictions.predictions) {
    return null;
  }

  const chartData = predictions.predictions.map((pred) => ({
    date: new Date(pred.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    predicted: pred.predicted_price.toFixed(2),
    confidence: (pred.confidence * 100).toFixed(0),
  }));

  const riskLevel = predictions.risk_score;
  const riskColor =
    riskLevel < 30
      ? 'bg-green-100 text-green-800'
      : riskLevel < 70
      ? 'bg-yellow-100 text-yellow-800'
      : 'bg-red-100 text-red-800';

  const trendColor =
    predictions.trend === 'increasing'
      ? 'text-red-600'
      : 'text-green-600';

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-1">
            AI Price Predictions (Next 7 Days)
          </h2>
          <p className="text-sm text-gray-600">
            {predictions.category.charAt(0).toUpperCase() +
              predictions.category.slice(1)} - {predictions.item}
          </p>
        </div>
        <div className="text-right">
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${riskColor}`}>
            Risk: {predictions.risk_score?.toFixed(0) || 'N/A'}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-sm text-gray-600">Current Price: </span>
            <span className="font-semibold text-gray-900">
              {predictions.current_price?.toFixed(2)} ILS
            </span>
          </div>
          <div>
            <span className="text-sm text-gray-600">Trend: </span>
            <span className={`font-semibold ${trendColor}`}>
              {predictions.trend === 'increasing' ? '↑ Increasing' : '↓ Decreasing'}
            </span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            label={{ value: 'Price (ILS)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            formatter={(value, name) => {
              if (name === 'predicted') {
                return [`${value} ILS`, 'Predicted Price'];
              }
              return [value, name];
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="predicted"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Predicted Price"
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 text-sm text-gray-600">
        <p>
          Average Confidence: {(
            chartData.reduce((sum, d) => sum + parseFloat(d.confidence), 0) /
            chartData.length
          ).toFixed(1)}%
        </p>
      </div>
    </div>
  );
};

export default PredictionCard;

