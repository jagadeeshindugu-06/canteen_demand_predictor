"""Pydantic schemas for API requests/responses."""

from typing import List
from pydantic import BaseModel


class PredictRequest(BaseModel):
    day_of_week: str
    meal_time: str
    weather: str
    special_event: bool
    food_item: str


class PredictResponse(BaseModel):
    predicted_demand: int
    food_item: str
    confidence_range: List[int]
