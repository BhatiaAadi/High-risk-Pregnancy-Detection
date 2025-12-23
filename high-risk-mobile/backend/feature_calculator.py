# backend/feature_calculator.py
import pandas as pd
from .schemas import PredictionRequest
import numpy as np

# CRITICAL: This list MUST match the feature order of your new model EXACTLY.
MODEL_FEATURE_NAMES = [
    'HEMOGLOBIN_min', 'NO_OF_WEEKS_max', 'systolic_bp', 'diastolic_bp',
    'weight_gain', 'weight_gain_per_week', 'AGE', 'HEIGHT', 'GRAVIDA',
    'PARITY', 'ABORTIONS', 'HIV', 'THYROID', 'RH_NEGATIVE',
    'CONSANGUINITY', 'IS_PREV_PREG', 'IMMUNE_CYCLE_DONE',
    'IRON_SUCROSE_INJ', 'ever_severe_anemia', 'HEMOGLOBIN_mean', 'BMI',
    'age_adolescent', 'age_elderly', 'age_very_young', 'gravida_parity_ratio',
    'underweight', 'normal_weight', 'obese', 'anemia_mild',
    'anemia_moderate', 'anemia_severe', 'inadequate_anc',
    'PHQ_SCORE_max', 'GAD_SCORE_max', 'inadequate_weight_gain'
]

def create_feature_vector(data: PredictionRequest) -> pd.DataFrame:
    """
    Takes raw input from the updated request and calculates the 35 derived
    features required by the new model.
    """
    input_data = data.dict()
    feature_dict = {}

    # 1. Direct Mapping and Renaming
    feature_dict['HEMOGLOBIN_min'] = input_data['min_hemoglobin']
    feature_dict['NO_OF_WEEKS_max'] = input_data['gestational_age']
    feature_dict['AGE'] = input_data['age']
    feature_dict['HEIGHT'] = input_data['height']
    feature_dict['GRAVIDA'] = input_data['gravida']
    feature_dict['PARITY'] = input_data['parity']
    feature_dict['ABORTIONS'] = input_data['abortions']
    feature_dict['HIV'] = int(input_data['hiv_positive'])
    feature_dict['THYROID'] = int(input_data['thyroid_disorder'])
    feature_dict['RH_NEGATIVE'] = int(input_data['rh_negative'])
    feature_dict['CONSANGUINITY'] = int(input_data['consanguineous_marriage'])
    feature_dict['IS_PREV_PREG'] = int(input_data['prev_pregnancy_complications'])
    feature_dict['IMMUNE_CYCLE_DONE'] = int(input_data['immunizations_complete'])
    feature_dict['IRON_SUCROSE_INJ'] = int(input_data['iron_injections'])
    # Assumption: Use current hemoglobin as a proxy for mean hemoglobin
    feature_dict['HEMOGLOBIN_mean'] = input_data['hemoglobin']
    feature_dict['PHQ_SCORE_max'] = input_data['phq_score']
    feature_dict['GAD_SCORE_max'] = input_data['gad_score']

    # 2. Engineered Features from User Input
    # Blood Pressure Parsing
    try:
        systolic, diastolic = map(int, input_data['bp'].split('/'))
        feature_dict['systolic_bp'] = systolic
        feature_dict['diastolic_bp'] = diastolic
    except (ValueError, AttributeError):
        # Default values if BP is malformed
        feature_dict['systolic_bp'] = 0
        feature_dict['diastolic_bp'] = 0

    # Weight Gain Calculation
    weight_gain = input_data['current_weight'] - input_data['initial_weight']
    feature_dict['weight_gain'] = weight_gain
    if feature_dict['NO_OF_WEEKS_max'] > 0:
        weight_gain_per_week = weight_gain / feature_dict['NO_OF_WEEKS_max']
    else:
        weight_gain_per_week = 0
    feature_dict['weight_gain_per_week'] = weight_gain_per_week
    feature_dict['inadequate_weight_gain'] = 1 if weight_gain_per_week < 0.2 else 0

    # Ever Severe Anemia
    feature_dict['ever_severe_anemia'] = 1 if feature_dict['HEMOGLOBIN_min'] < 7 else 0
    
    # 3. Features Derived from Other Features (from original logic)
    # BMI and Weight Categories (using initial weight as per convention)
    height_m = feature_dict['HEIGHT'] / 100
    bmi = input_data['initial_weight'] / (height_m ** 2) if height_m > 0 else 0
    feature_dict['BMI'] = bmi
    feature_dict['underweight'] = 1 if bmi < 18.5 else 0
    feature_dict['normal_weight'] = 1 if 18.5 <= bmi < 25 else 0 # Assuming 'normal_weight' is a feature
    feature_dict['obese'] = 1 if bmi >= 30 else 0

    # Age Categorization
    age = feature_dict['AGE']
    feature_dict['age_adolescent'] = 1 if 18 <= age < 20 else 0
    feature_dict['age_elderly'] = 1 if age > 35 else 0
    feature_dict['age_very_young'] = 1 if age < 18 else 0
    
    # Gravida-Parity Ratio
    feature_dict['gravida_parity_ratio'] = feature_dict['GRAVIDA'] / (feature_dict['PARITY'] + 1)

    # Anemia Severity (based on CURRENT hemoglobin)
    hb = input_data['hemoglobin']
    feature_dict['anemia_mild'] = 1 if 10 <= hb < 11 else 0
    feature_dict['anemia_moderate'] = 1 if 7 <= hb < 10 else 0
    feature_dict['anemia_severe'] = 1 if hb < 7 else 0

    # Inadequate ANC
    feature_dict['inadequate_anc'] = 1 if input_data['anc_visits'] < 4 else 0

    # 4. Create DataFrame in the correct order for the model
    # This ensures that if any feature is missing from the dict, it defaults to NaN/0 and raises an error.
    final_features = {key: [feature_dict.get(key, np.nan)] for key in MODEL_FEATURE_NAMES}
    feature_df = pd.DataFrame(final_features)

    # Final check for missing values
    if feature_df.isnull().values.any():
        missing_cols = feature_df.columns[feature_df.isnull().any()].tolist()
        raise ValueError(f"Missing values detected in feature vector for columns: {missing_cols}")

    return feature_df