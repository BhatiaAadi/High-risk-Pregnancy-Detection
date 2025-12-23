# backend/model_loader.py
import joblib
from pathlib import Path

MODEL_PATH = Path(__file__).parent / "model/random_forest_model.pkl"

def load_model():
    """Loads the serialized model from disk."""
    try:
        loaded = joblib.load(MODEL_PATH)
        # If loaded object is a dict, extract the model
        if isinstance(loaded, dict) and "model" in loaded:
            print("Model loaded from dict.")
            return loaded["model"]
        print("Model loaded directly.")
        return loaded
    except FileNotFoundError:
        print(f"Error: Model file not found at {MODEL_PATH}")
        return None

# Load the model on application startup
model = load_model()