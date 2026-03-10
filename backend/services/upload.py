"""CSV upload and parsing service."""

import io
import csv
from typing import List, Dict
from datetime import datetime
from sqlalchemy.orm import Session

from models.database import DemandRecord


def parse_csv(file_content: bytes) -> List[Dict]:
    """Parse CSV bytes into list of dicts."""
    content = file_content.decode("utf-8")
    reader = csv.DictReader(io.StringIO(content))
    rows = []
    for row in reader:
        clean = {k.strip().lower(): v.strip() for k, v in row.items() if k and v}
        if not clean:
            continue
        # Normalize column names
        if "day" in clean and "day_of_week" not in clean:
            clean["day_of_week"] = clean.pop("day", "")
        if "event" in clean and "special_event" not in clean:
            ev = str(clean.get("event", "no")).lower()
            clean["special_event"] = ev in ("yes", "true", "1")
            del clean["event"]
        if "quantity_sold" not in clean and "quantity" not in clean:
            continue
        qty = clean.get("quantity_sold") or clean.get("quantity", "0")
        try:
            clean["quantity_sold"] = float(qty)
        except ValueError:
            continue
        rows.append(clean)
    return rows


def save_to_db(db: Session, rows: List[Dict]) -> int:
    """Insert rows into demand_records. Returns count inserted."""
    count = 0
    for r in rows:
        record = DemandRecord(
            date=r.get("date", ""),
            day_of_week=r.get("day_of_week", ""),
            meal_time=r.get("meal_time", ""),
            weather=r.get("weather", ""),
            special_event=bool(r.get("special_event", False)),
            food_item=r.get("food_item", ""),
            quantity_sold=float(r.get("quantity_sold", 0)),
        )
        db.add(record)
        count += 1
    db.commit()
    return count
