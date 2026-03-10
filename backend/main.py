"""
Smart Canteen Demand Predictor - FastAPI Backend
"""

import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from models.database import init_db
from models.demand_record import seed_from_sample
from routes import predict_router, upload_router, insights_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    # Seed DB from sample CSV if empty
    from sqlalchemy.orm import Session
    from models.database import SessionLocal
    db = SessionLocal()
    try:
        seed_from_sample(db)
    finally:
        db.close()
    yield
    # shutdown if needed
    pass


app = FastAPI(title="Smart Canteen Demand Predictor API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict_router)
app.include_router(upload_router)
app.include_router(insights_router)


@app.get("/")
def root():
    return {"status": "ok", "message": "Smart Canteen Demand Predictor API"}
