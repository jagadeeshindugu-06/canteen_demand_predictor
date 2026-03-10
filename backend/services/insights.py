"""Insights service - aggregate queries for dashboard."""

from sqlalchemy.orm import Session
from sqlalchemy import func

from models.database import DemandRecord


def get_insights(db: Session):
    """Return most demanded item, peak day, average demand."""
    total = db.query(func.count(DemandRecord.id)).scalar() or 0
    if total == 0:
        return {
            "most_demanded_item": "N/A",
            "peak_demand_day": "N/A",
            "average_demand": 0,
            "total_records": 0,
        }

    avg = db.query(func.avg(DemandRecord.quantity_sold)).scalar() or 0
    avg = round(float(avg), 1)

    top_item = (
        db.query(DemandRecord.food_item, func.sum(DemandRecord.quantity_sold).label("total"))
        .group_by(DemandRecord.food_item)
        .order_by(func.sum(DemandRecord.quantity_sold).desc())
        .first()
    )
    most_demanded = top_item.food_item if top_item else "N/A"

    peak_day = (
        db.query(DemandRecord.day_of_week, func.sum(DemandRecord.quantity_sold).label("total"))
        .group_by(DemandRecord.day_of_week)
        .order_by(func.sum(DemandRecord.quantity_sold).desc())
        .first()
    )
    peak = peak_day.day_of_week if peak_day else "N/A"

    return {
        "most_demanded_item": most_demanded,
        "peak_demand_day": peak,
        "average_demand": avg,
        "total_records": total,
    }


def get_demand_by_day(db: Session):
    """Aggregate demand by day of week for chart."""
    rows = (
        db.query(DemandRecord.day_of_week, func.sum(DemandRecord.quantity_sold).label("total"))
        .group_by(DemandRecord.day_of_week)
        .all()
    )
    order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    by_day = {r.day_of_week: round(float(r.total), 0) for r in rows}
    return [{"day": d, "demand": int(by_day.get(d, 0))} for d in order]


def get_demand_by_meal(db: Session):
    """Aggregate demand by meal time for chart."""
    rows = (
        db.query(DemandRecord.meal_time, func.sum(DemandRecord.quantity_sold).label("total"))
        .group_by(DemandRecord.meal_time)
        .all()
    )
    return [{"meal": r.meal_time, "demand": int(round(float(r.total), 0))} for r in rows]


def get_trends(db: Session, limit: int = 20):
    """Historical demand trend (by date)."""
    rows = (
        db.query(DemandRecord.date, func.sum(DemandRecord.quantity_sold).label("total"))
        .group_by(DemandRecord.date)
        .order_by(DemandRecord.date)
        .limit(limit)
        .all()
    )
    return [{"date": r.date, "demand": int(round(float(r.total), 0))} for r in rows]
