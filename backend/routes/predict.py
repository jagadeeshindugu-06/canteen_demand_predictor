"""Prediction routes."""

from fastapi import APIRouter, HTTPException

from models.schemas import PredictRequest, PredictResponse
from services.prediction import predict_demand

router = APIRouter(prefix="/api", tags=["predict"])


@router.post("/predict", response_model=PredictResponse)
def predict(req: PredictRequest):
    try:
        result = predict_demand(
            day_of_week=req.day_of_week,
            meal_time=req.meal_time,
            weather=req.weather,
            special_event=req.special_event,
            food_item=req.food_item,
        )
        return PredictResponse(**result)
    except FileNotFoundError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
