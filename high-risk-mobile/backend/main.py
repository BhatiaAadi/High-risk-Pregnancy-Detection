# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from .schemas import PredictionRequest, PredictionResponse
from .model_loader import model
from .feature_calculator import create_feature_vector
from .recommendation_engine import generate_role_based_recommendations # <-- 
# Initialize the FastAPI app
app = FastAPI(
    title="Pregnancy Risk Prediction API",
    description="API for predicting high-risk pregnancy using a Random Forest model.",
    version="1.0.0"
)

# Configure CORS (Cross-Origin Resource Sharing)
# This allows the React Native app (running on a different origin) to communicate with the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development, allow all origins. For production, restrict this.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["Root"])
def read_root():
    """A simple endpoint to confirm the API is running."""
    return {"message": "Welcome to the Pregnancy Risk Prediction API!"}

@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
def predict_risk(request: PredictionRequest):
    """
    Accepts maternal health data, processes it, and returns a risk prediction.
    """
    if model is None:
        raise HTTPException(status_code=500, detail="Model is not loaded")

    # 1. Create feature vector from request data
    try:
        feature_vector = create_feature_vector(request)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error in feature calculation: {e}")

    # 2. Make prediction
    # predict_proba returns probabilities for [class_0, class_1]
    prediction_proba = model.predict_proba(feature_vector)[0]
    # Assuming class 1 is "High Risk"
    high_risk_confidence = prediction_proba[1]
    
    # 3. Process results
    is_high_risk = bool(high_risk_confidence > 0.5) # Using 0.5 as threshold
    recommendations_data = {}
    if is_high_risk:
            # If high risk, generate the detailed, role-based recommendations
            recommendations_data = generate_role_based_recommendations(request)

    return PredictionResponse(
        high_risk=is_high_risk,
        confidence=float(high_risk_confidence),
        risk_percentage=int(high_risk_confidence * 100),
        recommendations=recommendations_data, # Pass the new structured object
        next_steps="Consult with a healthcare provider to discuss these results in detail." if is_high_risk else "Continue with routine prenatal care."
    )