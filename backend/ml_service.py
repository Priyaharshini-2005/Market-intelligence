"""
ML Service Module for Price Prediction and Risk Scoring
Placeholder implementation ready for real ML model integration
"""

import numpy as np
from typing import List, Tuple


class PricePredictor:
    """
    Price prediction service using time series analysis
    Currently uses simple trend-based prediction
    TODO: Replace with trained XGBoost/LSTM model
    """
    
    def __init__(self):
        self.model_loaded = False
        # Placeholder for future model loading
        # self.model = self._load_model()
    
    def predict(self, historical_prices: List[float], days: int = 7) -> List[float]:
        """
        Predict prices for next N days based on historical data
        
        Args:
            historical_prices: List of historical prices
            days: Number of days to predict ahead
            
        Returns:
            List of predicted prices
        """
        if len(historical_prices) < 2:
            return [historical_prices[-1]] * days
        
        prices = np.array(historical_prices)
        
        # Simple trend-based prediction
        # Calculate moving average and trend
        window = min(7, len(prices))
        recent_prices = prices[-window:]
        
        # Calculate trend (slope)
        x = np.arange(len(recent_prices))
        trend = np.polyfit(x, recent_prices, 1)[0]
        
        # Calculate volatility
        volatility = np.std(recent_prices) / np.mean(recent_prices) if np.mean(recent_prices) > 0 else 0
        
        # Predict future prices
        predictions = []
        last_price = prices[-1]
        
        for i in range(1, days + 1):
            # Trend component
            trend_component = trend * i
            
            # Add some randomness based on volatility
            noise = np.random.normal(0, volatility * last_price * 0.1)
            
            predicted = last_price + trend_component + noise
            
            # Ensure non-negative prices
            predicted = max(predicted, last_price * 0.5)
            
            predictions.append(predicted)
            last_price = predicted
        
        return predictions
    
    def _load_model(self):
        """
        Placeholder for loading trained ML model
        TODO: Implement model loading from saved file
        """
        # Example:
        # import pickle
        # with open('models/price_predictor.pkl', 'rb') as f:
        #     return pickle.load(f)
        pass


class RiskScorer:
    """
    Risk scoring service based on price volatility
    Calculates risk levels: Low, Medium, High
    """
    
    def __init__(self):
        self.low_threshold = 0.05    # 5% volatility = Low risk
        self.medium_threshold = 0.15  # 15% volatility = Medium risk
        # Above 15% = High risk
    
    def calculate_risk(self, historical_prices: List[float], 
                       predictions: List[float] = None) -> float:
        """
        Calculate risk score (0-100) based on volatility
        
        Args:
            historical_prices: Historical price data
            predictions: Optional future predictions
            
        Returns:
            Risk score (0-100)
        """
        if len(historical_prices) < 2:
            return 50.0  # Medium risk if insufficient data
        
        prices = np.array(historical_prices)
        
        # Calculate historical volatility
        returns = np.diff(prices) / prices[:-1]
        volatility = np.std(returns) if len(returns) > 0 else 0
        
        # Calculate price change magnitude
        price_change = abs((prices[-1] - prices[0]) / prices[0]) if prices[0] > 0 else 0
        
        # If predictions provided, include future volatility
        if predictions and len(predictions) > 1:
            pred_array = np.array(predictions)
            future_returns = np.diff(pred_array) / pred_array[:-1]
            future_volatility = np.std(future_returns) if len(future_returns) > 0 else 0
            volatility = (volatility + future_volatility) / 2
        
        # Convert to risk score (0-100)
        # Higher volatility and price change = higher risk
        risk_score = min(100, (volatility * 200) + (price_change * 50))
        
        return float(risk_score)
    
    def get_risk_level(self, risk_score: float) -> str:
        """
        Convert risk score to risk level
        
        Args:
            risk_score: Risk score (0-100)
            
        Returns:
            Risk level: 'Low', 'Medium', or 'High'
        """
        if risk_score < 30:
            return 'Low'
        elif risk_score < 70:
            return 'Medium'
        else:
            return 'High'
    
    def get_risk_color(self, risk_level: str) -> str:
        """
        Get color code for risk level (for UI)
        
        Args:
            risk_level: 'Low', 'Medium', or 'High'
            
        Returns:
            Color hex code
        """
        colors = {
            'Low': '#10b981',      # Green
            'Medium': '#f59e0b',   # Amber
            'High': '#ef4444'      # Red
        }
        return colors.get(risk_level, '#6b7280')

