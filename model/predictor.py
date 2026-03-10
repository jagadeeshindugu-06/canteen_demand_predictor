"""
Smart Canteen Demand Predictor - Prediction Module
Loads trained model and predicts demand for given inputs.
"""

import os
import pickle
import numpy as np

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(SCRIPT_DIR, "model.pkl")

_artifact = None


def _load_artifact():
    """Lazy-load model artifact."""
    global _artifact
    if _artifact is None:
        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(
                f"Model not found at {MODEL_PATH}. Run: python model/train.py"
            )
        with open(MODEL_PATH, "rb") as f:
            _artifact = pickle.load(f)
    return _artifact


def predict(day_of_week: str, meal_time: str, weather: str, special_event: bool, food_item: str):
    """
    Predict quantity for given features.

    Returns: (predicted_quantity, confidence_low, confidence_high)
    """
    artifact = _load_artifact()
    model = artifact["model"]
    encoders = artifact["encoders"]

    feature_cols = ["day_of_week", "meal_time", "weather", "special_event", "food_item"]
    values = [day_of_week, meal_time, weather, 1 if special_event else 0, food_item]

    encoded = []
    for col, val in zip(feature_cols, values):
        le = encoders[col]
        try:
            encoded.append(le.transform([str(val)])[0])
        except ValueError:
            # Unknown category - use 0 as fallback
            encoded.append(0)

    X = np.array([encoded])
    pred = model.predict(X)[0]
    pred = max(0, int(round(pred)))

    # Simple confidence interval (e.g., ±15%)
    margin = max(10, int(pred * 0.15))
    return pred, pred - margin, pred + margin
