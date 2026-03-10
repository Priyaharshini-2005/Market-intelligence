import React, { useMemo } from 'react';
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

const PriceChart = ({ data, category }) => {
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return [];

    // Group by date and calculate average price per category
    const grouped = {};
    data.forEach((item) => {
      const date = new Date(item.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      if (!grouped[date]) {
        grouped[date] = { date, prices: [] };
      }
      grouped[date].prices.push(item.price);
    });

    // Calculate averages
    return Object.values(grouped)
      .map((item) => ({
        date: item.date,
        price: (
          item.prices.reduce((a, b) => a + b, 0) / item.prices.length
        ).toFixed(2),
      }))
      .slice(-30); // Last 30 data points
  }, [data]);

  if (chartData.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No data available for the selected category
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          angle={-45}
          textAnchor="end"
          height={80}
          interval="preserveStartEnd"
        />
        <YAxis
          label={{ value: 'Price (ILS)', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip
          formatter={(value) => [`${value} ILS`, 'Average Price']}
          labelStyle={{ color: '#374151' }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="price"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={{ r: 4 }}
          name="Average Price"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PriceChart;

