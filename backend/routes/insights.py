"""Insights and charts routes."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from models.database import get_db
from services.insights import get_insights, get_demand_by_day, get_demand_by_meal, get_trends

router = APIRouter(prefix="/api", tags=["insights"])


@router.get("/insights")
def insights(db: Session = Depends(get_db)):
    return get_insights(db)


@router.get("/charts/demand-by-day")
def chart_demand_by_day(db: Session = Depends(get_db)):
    return get_demand_by_day(db)


@router.get("/charts/demand-by-meal")
def chart_demand_by_meal(db: Session = Depends(get_db)):
    return get_demand_by_meal(db)


@router.get("/charts/trends")
def chart_trends(db: Session = Depends(get_db), limit: int = 30):
    return get_trends(db, limit=limit)
