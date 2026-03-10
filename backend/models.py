"""
Database Models for Market Intelligence Platform
"""

from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()


class PriceData(db.Model):
    """Market price data model"""
    __tablename__ = 'price_data'
    
    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String(50), nullable=False, index=True)
    item = db.Column(db.String(100), nullable=False, index=True)
    price = db.Column(db.Float, nullable=False)
    currency = db.Column(db.String(10), default='ILS')
    date = db.Column(db.DateTime, default=datetime.now, nullable=False, index=True)
    volatility = db.Column(db.Float, default=0.0)
    
    def __repr__(self):
        return f'<PriceData {self.item}: {self.price} {self.currency} on {self.date}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'category': self.category,
            'item': self.item,
            'price': self.price,
            'currency': self.currency,
            'date': self.date.isoformat(),
            'volatility': self.volatility
        }


class Prediction(db.Model):
    """Stored predictions model"""
    __tablename__ = 'predictions'
    
    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String(50), nullable=False)
    item = db.Column(db.String(100), nullable=False)
    predicted_price = db.Column(db.Float, nullable=False)
    confidence = db.Column(db.Float, default=0.0)
    prediction_date = db.Column(db.DateTime, nullable=False)
    target_date = db.Column(db.DateTime, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.now)
    
    def __repr__(self):
        return f'<Prediction {self.item}: {self.predicted_price} for {self.target_date}>'

