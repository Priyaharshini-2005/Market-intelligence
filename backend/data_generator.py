"""
Mock Data Generator for Market Intelligence Platform
Generates realistic Israeli market data for demonstration
"""

from models import db, PriceData
from datetime import datetime, timedelta
import random
import numpy as np


# Israeli market items by category
MARKET_DATA = {
    'food': {
        'Bread (1kg)': {'base_price': 8.5, 'volatility': 0.05},
        'Milk (1L)': {'base_price': 6.2, 'volatility': 0.04},
        'Eggs (12)': {'base_price': 12.0, 'volatility': 0.06},
        'Chicken (1kg)': {'base_price': 28.0, 'volatility': 0.08},
        'Rice (1kg)': {'base_price': 7.5, 'volatility': 0.05},
        'Pasta (500g)': {'base_price': 5.8, 'volatility': 0.04},
        'Tomatoes (1kg)': {'base_price': 9.0, 'volatility': 0.12},
        'Potatoes (1kg)': {'base_price': 4.5, 'volatility': 0.10},
        'Onions (1kg)': {'base_price': 5.0, 'volatility': 0.08},
        'Cheese (250g)': {'base_price': 15.0, 'volatility': 0.06}
    },
    'fuel': {
        'Gasoline (95)': {'base_price': 7.2, 'volatility': 0.15},
        'Diesel': {'base_price': 6.8, 'volatility': 0.14},
        'LPG': {'base_price': 3.5, 'volatility': 0.12}
    },
    'essentials': {
        'Electricity (kWh)': {'base_price': 0.55, 'volatility': 0.03},
        'Water (cubic meter)': {'base_price': 8.0, 'volatility': 0.02},
        'Internet (monthly)': {'base_price': 99.0, 'volatility': 0.01},
        'Mobile Plan (monthly)': {'base_price': 49.0, 'volatility': 0.02},
        'Public Transport (monthly)': {'base_price': 220.0, 'volatility': 0.05}
    }
}


def generate_mock_data(days: int = 90):
    """
    Generate mock market data for the past N days
    
    Args:
        days: Number of days of historical data to generate
    """
    print(f"Generating {days} days of mock market data...")
    
    end_date = datetime.now()
    start_date = end_date - timedelta(days=days)
    
    current_date = start_date
    records_created = 0
    
    while current_date <= end_date:
        # Generate data for each category and item
        for category, items in MARKET_DATA.items():
            for item_name, item_data in items.items():
                base_price = item_data['base_price']
                volatility = item_data['volatility']
                
                # Add some trend over time (slight inflation)
                days_from_start = (current_date - start_date).days
                trend_factor = 1 + (days_from_start * 0.0001)  # 0.01% per day
                
                # Add random variation
                variation = random.gauss(0, volatility)
                price = base_price * trend_factor * (1 + variation)
                
                # Ensure reasonable price bounds
                price = max(base_price * 0.7, min(base_price * 1.5, price))
                
                # Calculate volatility for this entry
                entry_volatility = abs(variation)
                
                # Create price record
                price_record = PriceData(
                    category=category,
                    item=item_name,
                    price=round(price, 2),
                    currency='ILS',
                    date=current_date,
                    volatility=round(entry_volatility, 4)
                )
                
                db.session.add(price_record)
                records_created += 1
        
        current_date += timedelta(days=1)
        
        # Commit in batches
        if records_created % 100 == 0:
            db.session.commit()
    
    db.session.commit()
    print(f"Created {records_created} price records")


def add_daily_update():
    """
    Add today's price data (for real-time updates)
    Call this daily to simulate new data
    """
    today = datetime.now()
    
    for category, items in MARKET_DATA.items():
        for item_name, item_data in items.items():
            # Get yesterday's price
            yesterday = today - timedelta(days=1)
            yesterday_price = PriceData.query.filter_by(
                category=category,
                item=item_name,
                date=yesterday
            ).first()
            
            if yesterday_price:
                base_price = yesterday_price.price
            else:
                base_price = item_data['base_price']
            
            volatility = item_data['volatility']
            variation = random.gauss(0, volatility)
            price = base_price * (1 + variation)
            price = max(base_price * 0.9, min(base_price * 1.1, price))
            
            price_record = PriceData(
                category=category,
                item=item_name,
                price=round(price, 2),
                currency='ILS',
                date=today,
                volatility=round(abs(variation), 4)
            )
            
            db.session.add(price_record)
    
    db.session.commit()

