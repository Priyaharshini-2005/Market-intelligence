import React from 'react';

const AlertCard = ({ alerts }) => {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Price Alerts
        </h2>
        <div className="text-center py-8 text-gray-500">
          <p>No significant price alerts at this time</p>
          <p className="text-sm mt-2">Market conditions are stable</p>
        </div>
      </div>
    );
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Price Alerts ({alerts.length})
      </h2>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.slice(0, 5).map((alert, index) => (
          <div
            key={index}
            className={`border-l-4 p-3 rounded ${getSeverityColor(alert.severity)}`}
          >
            <div className="flex justify-between items-start mb-1">
              <div>
                <h3 className="font-semibold text-gray-900">{alert.item}</h3>
                <p className="text-sm text-gray-600 capitalize">{alert.category}</p>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  alert.severity === 'high'
                    ? 'bg-red-200 text-red-900'
                    : 'bg-yellow-200 text-yellow-900'
                }`}
              >
                {alert.severity.toUpperCase()}
              </span>
            </div>
            <div className="mt-2 flex justify-between items-center">
              <div className="text-sm">
                <span className="text-gray-600">Price Change: </span>
                <span className="font-semibold text-red-600">
                  +{alert.change_percent.toFixed(1)}%
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {new Date(alert.date).toLocaleDateString()}
              </div>
            </div>
            <div className="mt-1 text-xs text-gray-600">
              {alert.old_price.toFixed(2)} ILS → {alert.new_price.toFixed(2)} ILS
            </div>
          </div>
        ))}
        {alerts.length > 5 && (
          <div className="text-center text-sm text-gray-500 pt-2">
            +{alerts.length - 5} more alerts
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertCard;

