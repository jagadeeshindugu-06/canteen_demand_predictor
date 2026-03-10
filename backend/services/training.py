"""Training service - trigger model retraining."""

import os
import subprocess
import sys

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TRAIN_SCRIPT = os.path.join(PROJECT_ROOT, "model", "train.py")


def train_from_sample():
    """Train model using sample dataset."""
    result = subprocess.run(
        [sys.executable, TRAIN_SCRIPT],
        cwd=PROJECT_ROOT,
        capture_output=True,
        text=True,
    )
    return result.returncode == 0, result.stdout, result.stderr


def train_from_csv(csv_path: str):
    """Train model from custom CSV path."""
    result = subprocess.run(
        [sys.executable, TRAIN_SCRIPT, csv_path],
        cwd=PROJECT_ROOT,
        capture_output=True,
        text=True,
    )
    return result.returncode == 0, result.stdout, result.stderr
