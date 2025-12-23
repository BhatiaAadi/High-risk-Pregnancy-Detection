# backend/schemas.py
from pydantic import BaseModel, Field
from typing import List, Dict

class PredictionRequest(BaseModel):
    age: int
    height: float
    initial_weight: float
    current_weight: float
    gravida: int
    parity: int
    abortions: int
    hiv_positive: bool
    thyroid_disorder: bool
    rh_negative: bool
    consanguineous_marriage: bool
    prev_pregnancy_complications: bool
    hemoglobin: float # Current Hemoglobin
    min_hemoglobin: float # Minimum recorded Hemoglobin
    anc_visits: int
    iron_injections: bool
    immunizations_complete: bool
    gestational_age: int # in weeks
    bp: str = Field(..., description="Blood pressure as a string, e.g., '120/80'")
    gad_score: int
    phq_score: int

    
class RoleRecommendations(BaseModel):
    short_term: List[str] = []
    long_term: List[str] = []

# UPDATED: The main response model
class PredictionResponse(BaseModel):
    high_risk: bool
    confidence: float
    risk_percentage: int
    # The old 'recommendations' field is replaced by this new structured dictionary
    recommendations: Dict[str, RoleRecommendations] = Field(
        ..., description="Recommendations structured by professional role."
    )
    next_steps: str

