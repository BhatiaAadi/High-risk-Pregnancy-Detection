from .schemas import RoleRecommendations, PredictionRequest
from typing import Dict

def generate_role_based_recommendations(request: PredictionRequest) -> Dict[str, RoleRecommendations]:
    """
    Generates a structured dictionary of recommendations based on the input data,
    tailored for different healthcare roles.
    """
    recs = {
        "ASHA Worker": RoleRecommendations(),
        "ANM": RoleRecommendations(),
        "Medical Officer": RoleRecommendations()
    }

    # --- ASHA Worker Recommendations ---
    recs["ASHA Worker"].short_term.extend([
        "Schedule immediate follow-up visit within 48 hours.",
        "Educate patient on warning signs (e.g., bleeding, severe pain, decreased fetal movement).",
        "Ensure adherence to prescribed medications and supplements."
    ])
    recs["ASHA Worker"].long_term.extend([
        "Coordinate with ANM for continuous monitoring and follow-up.",
        "Provide nutritional counseling sessions."
    ])

    # --- ANM Recommendations (Condition-based) ---
    recs["ANM"].short_term.append("Conduct detailed clinical assessment.")
    if request.bp and (int(request.bp.split('/')[0]) >= 140 or int(request.bp.split('/')[1]) >= 90):
        recs["ANM"].short_term.append("Monitor BP closely due to elevated levels.")
    if request.hemoglobin < 11:
        recs["ANM"].short_term.append("Monitor hemoglobin levels due to anemia.")
    
    recs["ANM"].short_term.append("Refer to Medical Officer if abnormalities are detected or worsen.")
    
    recs["ANM"].long_term.extend([
        "Schedule regular ultrasound checks as per protocol.",
        "Track mental health scores (PHQ, GAD) at each visit."
    ])

    # --- Medical Officer Recommendations ---
    recs["Medical Officer"].short_term.extend([
        "Review the high-risk classification and patient history.",
        "Prescribe necessary interventions or specialist referrals.",
        "Consider a video consultation to discuss the case with the patient/ANM."
    ])
    recs["Medical Officer"].long_term.extend([
        "Monitor high-risk cases via a centralized dashboard or registry.",
        "Plan for delivery at an appropriately equipped facility (e.g., FRU)."
    ])

    return recs