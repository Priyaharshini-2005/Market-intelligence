"""
AI-Driven Real-Time Market Intelligence Platform
Backend Flask API Server
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta
import random
import numpy as np
from models import db, PriceData, Prediction
from ml_service import PricePredictor, RiskScorer
from data_generator import generate_mock_data

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///market_intelligence.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Enable CORS for frontend
CORS(app)

# Initialize database
db.init_app(app)

# Initialize ML services
predictor = PricePredictor()
risk_scorer = RiskScorer()

# Initialize database tables
with app.app_context():
    db.create_all()
    # Generate initial mock data if database is empty
    if PriceData.query.count() == 0:
        generate_mock_data()


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat()
    })


@app.route('/api/prices', methods=['GET'])
def get_prices():
    """
    Get market prices with optional filtering
    Query params: category (food, fuel, essentials), days (1-30)
    """
    category = request.args.get('category', 'all')
    days = int(request.args.get('days', 7))
    
    # Calculate date range
    end_date = datetime.now()
    start_date = end_date - timedelta(days=days)
    
    # Query database
    query = PriceData.query.filter(
        PriceData.date >= start_date,
        PriceData.date <= end_date
    )
    
    if category != 'all':
        query = query.filter_by(category=category)
    
    prices = query.order_by(PriceData.date.desc()).all()
    
    # Format response
    result = []
    for price in prices:
        result.append({
            'id': price.id,
            'category': price.category,
            'item': price.item,
            'price': price.price,
            'currency': price.currency,
            'date': price.date.isoformat(),
            'volatility': price.volatility
        })
    
    return jsonify({
        'success': True,
        'data': result,
        'count': len(result)
    })


@app.route('/api/predict', methods=['POST'])
def predict_prices():
    """
    Predict price fluctuations for next 7 days
    Body: { "category": "food", "item": "Bread" }
    """
    data = request.get_json() or {}
    category = data.get('category', 'food')
    item = data.get('item', None)
    days = data.get('days', 7)
    
    # Get historical data
    end_date = datetime.now()
    start_date = end_date - timedelta(days=30)
    
    query = PriceData.query.filter(
        PriceData.date >= start_date,
        PriceData.date <= end_date,
        PriceData.category == category
    )
    
    if item:
        query = query.filter_by(item=item)
    
    historical = query.order_by(PriceData.date.asc()).all()
    
    if not historical:
        return jsonify({
            'success': False,
            'error': 'Insufficient historical data'
        }), 400
    
    # Prepare data for prediction
    prices = [p.price for p in historical]
    
    # Get prediction from ML service
    predictions = predictor.predict(prices, days=days)
    
    # Calculate risk score
    risk_score = risk_scorer.calculate_risk(prices, predictions)
    
    # Format response
    prediction_dates = []
    for i in range(days):
        date = end_date + timedelta(days=i+1)
        prediction_dates.append(date.isoformat())
    
    return jsonify({
        'success': True,
        'category': category,
        'item': item or 'All items',
        'predictions': [
            {
                'date': date,
                'predicted_price': float(pred),
                'confidence': float(random.uniform(0.75, 0.95))
            }
            for date, pred in zip(prediction_dates, predictions)
        ],
        'risk_score': risk_score,
        'current_price': float(prices[-1]),
        'trend': 'increasing' if predictions[-1] > prices[-1] else 'decreasing'
    })


@app.route('/api/risk-score', methods=['GET'])
def get_risk_score():
    """
    Get risk score for a category or item
    Query params: category, item (optional)
    """
    category = request.args.get('category', 'food')
    item = request.args.get('item', None)
    
    # Get recent data
    end_date = datetime.now()
    start_date = end_date - timedelta(days=30)
    
    query = PriceData.query.filter(
        PriceData.date >= start_date,
        PriceData.date <= end_date,
        PriceData.category == category
    )
    
    if item:
        query = query.filter_by(item=item)
    
    prices = query.order_by(PriceData.date.asc()).all()
    
    if not prices:
        return jsonify({
            'success': False,
            'error': 'No data available'
        }), 400
    
    price_values = [p.price for p in prices]
    
    # Calculate risk score
    risk_score = risk_scorer.calculate_risk(price_values)
    
    # Get volatility trend
    volatilities = [p.volatility for p in prices[-7:]]
    avg_volatility = np.mean(volatilities) if volatilities else 0
    
    return jsonify({
        'success': True,
        'category': category,
        'item': item or 'All items',
        'risk_score': risk_score,
        'risk_level': risk_scorer.get_risk_level(risk_score),
        'volatility': float(avg_volatility),
        'price_change_7d': float((price_values[-1] - price_values[-7]) / price_values[-7] * 100) if len(price_values) >= 7 else 0
    })


@app.route('/api/categories', methods=['GET'])
def get_categories():
    """Get all available categories and items"""
    categories = db.session.query(PriceData.category).distinct().all()
    items_by_category = {}
    
    for cat in categories:
        items = db.session.query(PriceData.item).filter_by(category=cat[0]).distinct().all()
        items_by_category[cat[0]] = [item[0] for item in items]
    
    return jsonify({
        'success': True,
        'categories': items_by_category
    })


@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    """
    Get price alerts for abnormal spikes
    Query params: threshold (default 15% increase)
    """
    threshold = float(request.args.get('threshold', 15.0))
    
    # Get recent prices grouped by item
    end_date = datetime.now()
    start_date = end_date - timedelta(days=7)
    
    prices = PriceData.query.filter(
        PriceData.date >= start_date,
        PriceData.date <= end_date
    ).order_by(PriceData.date.desc()).all()
    
    # Group by item and detect spikes
    alerts = []
    items_dict = {}
    
    for price in prices:
        key = f"{price.category}:{price.item}"
        if key not in items_dict:
            items_dict[key] = []
        items_dict[key].append(price)
    
    for key, price_list in items_dict.items():
        if len(price_list) >= 2:
            price_list.sort(key=lambda x: x.date)
            old_price = price_list[0].price
            new_price = price_list[-1].price
            change_pct = ((new_price - old_price) / old_price) * 100
            
            if change_pct >= threshold:
                alerts.append({
                    'category': price_list[-1].category,
                    'item': price_list[-1].item,
                    'old_price': float(old_price),
                    'new_price': float(new_price),
                    'change_percent': float(change_pct),
                    'date': price_list[-1].date.isoformat(),
                    'severity': 'high' if change_pct >= 25 else 'medium'
                })
    
    alerts.sort(key=lambda x: x['change_percent'], reverse=True)
    
    return jsonify({
        'success': True,
        'alerts': alerts[:10],  # Top 10 alerts
        'count': len(alerts)
    })


if __name__ == '__main__':
    app.run(debug=True, port=5000)

