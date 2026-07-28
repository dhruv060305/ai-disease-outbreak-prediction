import os
import joblib
import pandas as pd
import numpy as np

# ==========================================================
# Paths
# ==========================================================

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(CURRENT_DIR)

MODELS_DIR = os.path.join(BACKEND_DIR, "models")

# ==========================================================
# Load Saved Models
# ==========================================================

model = joblib.load(os.path.join(MODELS_DIR, "disease_model.pkl"))
scaler = joblib.load(os.path.join(MODELS_DIR, "scaler.pkl"))
label_encoder = joblib.load(os.path.join(MODELS_DIR, "label_encoder.pkl"))

state_encoder = joblib.load(
    os.path.join(MODELS_DIR, "state_ut_encoder.pkl")
)

district_encoder = joblib.load(
    os.path.join(MODELS_DIR, "district_encoder.pkl")
)

week_encoder = joblib.load(
    os.path.join(MODELS_DIR, "week_of_outbreak_encoder.pkl")
)

# ==========================================================
# Prediction Function
# ==========================================================

def predict_disease(
    week_of_outbreak,
    state_ut,
    district,
    cases,
    deaths,
    day,
    mon,
    year,
    preci,
    lai,
    temp
):

    # ------------------------------------------
    # Validate Week
    # ------------------------------------------

    if week_of_outbreak not in week_encoder.classes_:
        return {
            "success": False,
            "error": f"Week '{week_of_outbreak}' not found.",
            "available_weeks": week_encoder.classes_.tolist()
        }

    # ------------------------------------------
    # Validate State
    # ------------------------------------------

    if state_ut not in state_encoder.classes_:
        return {
            "success": False,
            "error": f"State '{state_ut}' not found.",
            "available_states": state_encoder.classes_.tolist()
        }

    # ------------------------------------------
    # Validate District
    # ------------------------------------------

    if district not in district_encoder.classes_:
        matching = [
            d for d in district_encoder.classes_
            if district.lower() in d.lower()
        ]

        return {
            "success": False,
            "error": f"District '{district}' not found.",
            "did_you_mean": matching
        }

    # ------------------------------------------
    # Encode
    # ------------------------------------------

    week = week_encoder.transform([week_of_outbreak])[0]
    state = state_encoder.transform([state_ut])[0]
    district = district_encoder.transform([district])[0]

    # ------------------------------------------
    # Build DataFrame
    # ------------------------------------------

    sample = pd.DataFrame([{
        "week_of_outbreak": week,
        "state_ut": state,
        "district": district,
        "Cases": cases,
        "Deaths": deaths,
        "day": day,
        "mon": mon,
        "year": year,
        "preci": preci,
        "LAI": lai,
        "Temp": temp
    }])

    # ------------------------------------------
    # Scale
    # ------------------------------------------

    sample_scaled = scaler.transform(sample)

    # ------------------------------------------
    # Prediction
    # ------------------------------------------

    pred = model.predict(sample_scaled)[0]

    probs = model.predict_proba(sample_scaled)[0]

    confidence = float(np.max(probs) * 100)

    disease = label_encoder.inverse_transform([pred])[0]

    # ------------------------------------------
    # Risk Level
    # ------------------------------------------

    if confidence >= 90:
        risk = "Very High"

    elif confidence >= 75:
        risk = "High"

    elif confidence >= 50:
        risk = "Medium"

    else:
        risk = "Low"

    # ------------------------------------------
    # Probability Dictionary
    # ------------------------------------------

    probability_dict = {}

    for i in range(len(probs)):
        disease_name = label_encoder.inverse_transform([i])[0]
        probability_dict[disease_name] = round(
            float(probs[i]) * 100,
            2
        )

    return {

        "success": True,

        "predicted_disease": disease,

        "confidence": round(confidence, 2),

        "risk_level": risk,

        "probabilities": probability_dict

    }


# ==========================================================
# Test
# ==========================================================

if __name__ == "__main__":

    result = predict_disease(

        week_of_outbreak="1st week",

        state_ut="Maharashtra",

        district="Mumbai (city)",

        cases=120,

        deaths=2,

        day=5,

        mon=7,

        year=2025,

        preci=0.35,

        lai=20,

        temp=302

    )

    print("\nPrediction Result\n")
    print(result)