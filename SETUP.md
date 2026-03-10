# Quick Setup Guide

## 🚀 Quick Start (5 minutes)

### Step 1: Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment (Windows)
python -m venv venv
venv\Scripts\activate

# Create virtual environment (Mac/Linux)
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```

✅ Backend should be running at `http://localhost:5000`

### Step 2: Frontend Setup (New Terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

✅ Frontend should open at `http://localhost:3000`

## 🧪 Verify Installation

1. **Backend Health Check:**
   - Open browser: `http://localhost:5000/api/health`
   - Should return: `{"status": "healthy", "timestamp": "..."}`

2. **Frontend:**
   - Should automatically open in browser
   - Navigate to Dashboard
   - Charts and data should load

## 📊 Test API Endpoints

### Get Prices
```bash
curl http://localhost:5000/api/prices?category=food&days=7
```

### Get Predictions
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"category": "food", "days": 7}'
```

### Get Risk Score
```bash
curl http://localhost:5000/api/risk-score?category=food
```

## ⚠️ Troubleshooting

### Backend Issues

**Port 5000 already in use:**
- Change port in `app.py`: `app.run(debug=True, port=5001)`

**Database errors:**
- Delete `market_intelligence.db` and restart server
- Database will be recreated automatically

**Import errors:**
- Ensure virtual environment is activated
- Reinstall: `pip install -r requirements.txt`

### Frontend Issues

**Port 3000 already in use:**
- React will prompt to use another port
- Or change in `package.json` scripts

**API connection errors:**
- Ensure backend is running
- Check `src/services/api.js` has correct URL
- Check CORS is enabled in backend

**Build errors:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 📝 Next Steps

1. Explore the Dashboard
2. Try different category filters
3. Check price predictions
4. Review risk scores
5. Monitor price alerts

## 🔄 Daily Updates

To simulate daily price updates, you can call:
```python
from data_generator import add_daily_update
add_daily_update()
```

Or restart the server (it will generate fresh data).

---

**Need Help?** Check the main README.md for detailed documentation.

