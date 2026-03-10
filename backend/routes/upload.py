"""Upload and train routes."""

import os
import tempfile
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session

from models.database import get_db
from services.upload import parse_csv, save_to_db
from services.training import train_from_sample, train_from_csv

router = APIRouter(prefix="/api", tags=["upload"])


@router.post("/upload")
def upload_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Please upload a CSV file")
    content = file.file.read()
    rows = parse_csv(content)
    if not rows:
        raise HTTPException(status_code=400, detail="No valid rows found in CSV")
    count = save_to_db(db, rows)
    return {"message": f"Uploaded {count} records successfully", "count": count}


@router.post("/train")
def train(db: Session = Depends(get_db)):
    ok, stdout, stderr = train_from_sample()
    if ok:
        return {"message": "Model trained successfully", "stdout": stdout}
    raise HTTPException(status_code=500, detail=stderr or stdout)
