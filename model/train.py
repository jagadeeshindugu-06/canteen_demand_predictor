"""
Smart Canteen Demand Predictor - Model Training Script
Trains a Random Forest Regressor on historical demand data.
"""

import os
import sys
import pickle
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

# Get paths relative to script location
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
DATASET_PATH = os.path.join(PROJECT_ROOT, "dataset", "sample_demand_data.csv")
MODEL_PATH = os.path.join(SCRIPT_DIR, "model.pkl")


def load_and_prepare_data(csv_path=None):
    """Load CSV data and prepare features."""
    path = csv_path or DATASET_PATH
    if not os.path.exists(path):
        raise FileNotFoundError(f"Dataset not found: {path}")

    df = pd.read_csv(path)
    # Normalize column names (handle date/day, event)
    df.columns = df.columns.str.strip().str.lower()
    column_map = {"day": "day_of_week", "event": "special_event"}
    df = df.rename(columns=column_map)

    required = ["day_of_week", "meal_time", "weather", "special_event", "food_item", "quantity_sold"]
    for col in required:
        if col not in df.columns:
            raise ValueError(f"Missing required column: {col}")

    # Map special_event to binary
    df["special_event"] = df["special_event"].apply(
        lambda x: 1 if str(x).strip().lower() in ("yes", "true", "1") else 0
    )

    return df


def train_model(df):
    """Train Random Forest and return model with encoders."""
    feature_cols = ["day_of_week", "meal_time", "weather", "special_event", "food_item"]
    X = df[feature_cols]
    y = df["quantity_sold"]

    encoders = {}
    X_encoded = X.copy()
    for col in feature_cols:
        le = LabelEncoder()
        X_encoded[col] = le.fit_transform(X[col].astype(str))
        encoders[col] = le
    X = X_encoded

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    model = RandomForestRegressor(n_estimators=100, random_state=42, max_depth=10)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    mae = mean_absolute_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    print(f"Model trained. MAE: {mae:.2f}, R2: {r2:.4f}")

    return model, encoders


def save_model(model, encoders):
    """Save model and encoders to pickle file."""
    artifact = {"model": model, "encoders": encoders}
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(artifact, f)
    print(f"Model saved to {MODEL_PATH}")


def main():
    csv_path = sys.argv[1] if len(sys.argv) > 1 else None
    df = load_and_prepare_data(csv_path)
    model, encoders = train_model(df)
    save_model(model, encoders)


if __name__ == "__main__":
    main()
