"""Seed demand records from sample CSV."""

import os
import csv
from sqlalchemy.orm import Session

from models.database import DemandRecord

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SAMPLE_PATH = os.path.join(PROJECT_ROOT, "dataset", "sample_demand_data.csv")


def seed_from_sample(db: Session):
    """Seed DB from sample CSV if no records exist."""
    count = db.query(DemandRecord).count()
    if count > 0:
        return

    if not os.path.exists(SAMPLE_PATH):
        return

    with open(SAMPLE_PATH, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            ev = str(row.get("event", "no")).strip().lower()
            special = ev in ("yes", "true", "1")
            try:
                qty = float(row.get("quantity_sold", 0))
            except (ValueError, TypeError):
                continue
            rec = DemandRecord(
                date=row.get("date", ""),
                day_of_week=row.get("day", ""),
                meal_time=row.get("meal_time", ""),
                weather=row.get("weather", ""),
                special_event=special,
                food_item=row.get("food_item", ""),
                quantity_sold=qty,
            )
            db.add(rec)
    db.commit()
