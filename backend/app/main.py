
from pathlib import Path

import joblib
import pandas as pd

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from backend.app.schemas.student import (
    StudentInput,
    PredictionResponse
)


# =====================================
# 1. PROJECT CONFIGURATION
# =====================================

BASE_DIR = Path(__file__).resolve().parents[2]

REGRESSION_MODEL_PATH = (
    BASE_DIR / "ml" / "saved_models"
    / "gradient_boosting.joblib"
)

CLASSIFICATION_MODEL_PATH = (
    BASE_DIR / "ml" / "saved_models"
    / "logistic_regression_classifier.joblib"
)

RISK_THRESHOLD = 0.40


# =====================================
# 2. LOAD TRAINED MODELS
# =====================================

grade_model = joblib.load(REGRESSION_MODEL_PATH)

risk_model = joblib.load(CLASSIFICATION_MODEL_PATH)


# =====================================
# 3. INITIALIZE FASTAPI
# =====================================

app = FastAPI(
    title="AI-Powered Student Performance Prediction System",
    description=(
        "Predicts student final grades and "
        "identifies students potentially at risk."
    ),
    version="1.0.0"
)


# =====================================
# 4. FRONTEND CONNECTION
# =====================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# =====================================
# 5. HOME ENDPOINT
# =====================================

@app.get("/")
def home():

    return {
        "message": "Student Performance Prediction API",
        "status": "running"
    }


# =====================================
# 6. HEALTH CHECK ENDPOINT
# =====================================

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "regression_model": "loaded",
        "classification_model": "loaded"
    }


# =====================================
# 7. STUDENT PREDICTION ENDPOINT
# =====================================

@app.post("/predict", response_model=PredictionResponse)
def predict(student: StudentInput):

    try:

        # Convert input into a DataFrame
        student_data = pd.DataFrame(
            [student.model_dump()]
        )

        # Predict final grade
        predicted_grade = float(
            grade_model.predict(student_data)[0]
        )

        # Calculate at-risk probability
        risk_probability = float(
            risk_model.predict_proba(student_data)[0][1]
        )

        # Apply selected threshold
        if risk_probability >= RISK_THRESHOLD:
            risk_status = "At Risk"
        else:
            risk_status = "Not At Risk"

        # Return predictions
        return PredictionResponse(
            predicted_grade=round(predicted_grade, 2),
            risk_probability=round(risk_probability, 4),
            risk_status=risk_status,
            risk_threshold=RISK_THRESHOLD,
            grade_scale="0-20"
        )

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )
