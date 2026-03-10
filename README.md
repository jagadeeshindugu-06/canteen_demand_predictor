# Smart Canteen Demand Predictor

AI-powered food demand prediction for canteens. Reduces waste and prevents shortages by forecasting demand based on day of week, meal time, weather, and special events.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Recharts, Framer Motion
- **Backend:** FastAPI
- **ML:** Scikit-learn (Random Forest Regressor)
- **Database:** SQLite

## Project Structure

```
hack/
├── frontend/          # React app
├── backend/           # FastAPI API
├── model/             # ML training & prediction
├── dataset/           # Sample & uploaded CSV data
└── README.md
```

## Prerequisites

- Python 3.7+ (3.9+ recommended)
- Node.js 18+
- npm or yarn

## Setup & Run

### 1. Backend (Python)

```bash
# Create and activate virtual environment
cd hack
python -m venv venv
venv\Scripts\activate    # Windows
# source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r backend/requirements.txt

# Train the ML model (required before first run)
python model/train.py

# Start the API server
cd backend
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The backend will seed the database from `dataset/sample_demand_data.csv` on first run.

### 2. Frontend

```bash
# In a new terminal
cd hack/frontend
npm install
npm run dev
```

Open http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/predict` | Predict demand (JSON body) |
| POST | `/api/upload` | Upload CSV file |
| POST | `/api/train` | Retrain model |
| GET | `/api/insights` | Get insights (top item, peak day, avg demand) |
| GET | `/api/charts/demand-by-day` | Chart data by day |
| GET | `/api/charts/demand-by-meal` | Chart data by meal |
| GET | `/api/charts/trends` | Historical trends |

## Predict Request Example

```json
{
  "day_of_week": "Monday",
  "meal_time": "Lunch",
  "weather": "Sunny",
  "special_event": false,
  "food_item": "Biryani"
}
```

## CSV Upload Format

Required columns: `date`, `day`, `meal_time`, `weather`, `event`, `food_item`, `quantity_sold`

| date       | day      | meal_time | weather | event | food_item | quantity_sold |
|------------|----------|-----------|---------|-------|-----------|---------------|
| 2024-01-15 | Monday   | Lunch     | Sunny   | No    | Biryani   | 120           |
| 2024-01-15 | Monday   | Lunch     | Sunny   | No    | Meals     | 145           |

## Features

- Landing page with problem description and AI explanation
- Dashboard with input form (day, meal, weather, event, food item)
- Prediction results with confidence range and chart
- Demand by day of week (bar chart)
- Demand by meal time (pie chart)
- Historical demand trends (line chart)
- Insights: most demanded item, peak day, average demand
- CSV upload for historical data
- Retrain model button
- Dark/light theme toggle
- Responsive, glassmorphism UI
