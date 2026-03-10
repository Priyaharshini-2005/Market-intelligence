# AI-Driven Real-Time Market Intelligence Platform for Israel

A comprehensive web application that predicts price fluctuations and helps consumers, retailers, and policymakers tackle market instability in Israel using AI-powered analytics.

## 🎯 Project Overview

This platform provides real-time market intelligence with:
- **Real-time price monitoring** across food, fuel, and essential commodities
- **AI-powered price predictions** for the next 7 days
- **Risk assessment** with volatility scoring
- **Price alerts** for abnormal spikes
- **Interactive dashboards** with beautiful visualizations

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Interactive data visualizations
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Python Flask** - RESTful API server
- **SQLAlchemy** - ORM for database operations
- **SQLite** - Database (can be upgraded to PostgreSQL)
- **NumPy & Pandas** - Data processing
- **scikit-learn** - Machine learning framework (placeholder)

## 📁 Project Structure

```
market-intelligence-platform/
├── backend/
│   ├── app.py                 # Flask API server
│   ├── models.py              # Database models
│   ├── ml_service.py          # ML prediction & risk scoring
│   ├── data_generator.py      # Mock data generation
│   ├── requirements.txt       # Python dependencies
│   └── market_intelligence.db # SQLite database (generated)
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── LandingPage.js
│   │   │   ├── Dashboard.js
│   │   │   ├── PriceChart.js
│   │   │   ├── PredictionCard.js
│   │   │   ├── RiskScoreCard.js
│   │   │   └── AlertCard.js
│   │   ├── services/
│   │   │   └── api.js         # API service layer
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- **Python 3.8+** installed
- **Node.js 16+** and **npm** installed
- **Git** (optional, for cloning)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Flask server:**
   ```bash
   python app.py
   ```

   The API will be available at `http://localhost:5000`

   **Note:** The database and mock data will be automatically created on first run.

### Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

## 📡 API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Prices
- `GET /api/prices?category={category}&days={days}` - Get price data
  - `category`: `all`, `food`, `fuel`, `essentials`
  - `days`: Number of days (default: 7)

### Predictions
- `POST /api/predict` - Get price predictions
  ```json
  {
    "category": "food",
    "item": "Bread (1kg)",
    "days": 7
  }
  ```

### Risk Score
- `GET /api/risk-score?category={category}&item={item}` - Get risk assessment

### Categories
- `GET /api/categories` - Get all available categories and items

### Alerts
- `GET /api/alerts?threshold={threshold}` - Get price alerts (default threshold: 15%)

## 🎨 Features

### 1. Landing Page
- Problem statement and solution overview
- Feature highlights
- User role descriptions (Consumer, Retailer, Policymaker)
- Call-to-action buttons

### 2. Dashboard
- **Real-time Price Charts**: Interactive line charts showing price trends
- **AI Predictions**: 7-day price forecasts with confidence scores
- **Risk Score Cards**: Visual risk assessment with color-coded indicators
- **Price Alerts**: Notifications for abnormal price spikes
- **Category Filters**: Filter by food, fuel, or essentials

### 3. Risk Scoring
- **Low Risk** (Green): < 30 score - Stable prices
- **Medium Risk** (Yellow): 30-70 score - Moderate volatility
- **High Risk** (Red): > 70 score - High volatility

## 🤖 ML/AI Implementation

### Current Implementation (Placeholder)
- **Price Prediction**: Trend-based forecasting using moving averages and volatility
- **Risk Scoring**: Volatility-based calculation using standard deviation

### Future ML Integration
The codebase is structured to easily integrate:
- **XGBoost** models for price prediction
- **LSTM** networks for time series forecasting
- **Real-time model training** with new data
- **Feature engineering** pipelines

See `backend/ml_service.py` for ML service structure.

## 📊 Mock Data

The platform includes realistic mock data for:
- **Food**: Bread, Milk, Eggs, Chicken, Rice, Pasta, Vegetables, Cheese
- **Fuel**: Gasoline, Diesel, LPG
- **Essentials**: Electricity, Water, Internet, Mobile Plans, Public Transport

Data includes:
- Historical prices (90 days)
- Realistic volatility patterns
- Israeli Shekel (ILS) currency
- Daily price variations

## 🔧 Configuration

### Environment Variables (Optional)
Create a `.env` file in the backend directory:
```env
FLASK_ENV=development
DATABASE_URL=sqlite:///market_intelligence.db
API_PORT=5000
```

### Frontend API URL
Update `frontend/src/services/api.js` if your backend runs on a different port:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
python -m pytest  # If pytest is installed
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📝 Development Notes

### Database
- Uses SQLite for easy setup (no configuration needed)
- Can be upgraded to PostgreSQL by changing `SQLALCHEMY_DATABASE_URI` in `app.py`
- Database file: `backend/market_intelligence.db`

### Adding New Categories/Items
Edit `backend/data_generator.py`:
```python
MARKET_DATA = {
    'your_category': {
        'Your Item': {'base_price': 10.0, 'volatility': 0.05}
    }
}
```

### Customizing ML Models
Edit `backend/ml_service.py`:
- Replace `PricePredictor.predict()` with your trained model
- Update `RiskScorer.calculate_risk()` with custom risk logic

## 🚀 Deployment

### Backend Deployment
1. Set `FLASK_ENV=production`
2. Use a production WSGI server (e.g., Gunicorn)
3. Configure PostgreSQL for production database

### Frontend Deployment
1. Build production bundle:
   ```bash
   npm run build
   ```
2. Deploy `build/` folder to static hosting (Netlify, Vercel, etc.)

## 📄 License

This project is created for academic and competition purposes.

## 👥 User Roles

### Consumer
- View price trends
- Set price alerts
- Make informed purchasing decisions

### Retailer
- Monitor market trends
- Optimize inventory
- Adjust pricing strategies

### Policymaker
- Track market stability
- Identify volatility patterns
- Make data-driven policy decisions

## 🎯 Future Enhancements

- [ ] User authentication and role-based access
- [ ] Real-time data integration with market APIs
- [ ] Advanced ML models (XGBoost, LSTM)
- [ ] Email/SMS alert notifications
- [ ] Historical data export
- [ ] Multi-language support (Hebrew, Arabic)
- [ ] Mobile app version
- [ ] Advanced analytics dashboard

## 🤝 Contributing

This is an academic project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📧 Support

For questions or issues, please refer to the project documentation or contact the development team.

---

**Built with ❤️ for Israel's Market Intelligence**

