"""Prediction service - wraps ML model."""

import sys
import os

# Add project root so we can import model (must be before import)
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from model.predictor import predict as ml_predict


def predict_demand(day_of_week: str, meal_time: str, weather: str, special_event: bool, food_item: str):
    """Predict demand and return result with confidence range."""
    pred, low, high = ml_predict(day_of_week, meal_time, weather, special_event, food_item)
    return {
        "predicted_demand": pred,
        "food_item": food_item,
        "confidence_range": [max(0, low), high],
    }
