from fastapi import APIRouter
import pandas as pd
import os

from ai.predict_model import predict_disease

router = APIRouter(
    prefix="/heatmap",
    tags=["Heatmap"]
)

# =====================================================
# Paths
# =====================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "raw",
    "Final_data.csv"
)

# =====================================================
# Heatmap API
# =====================================================

@router.get("/")
def generate_heatmap():

    df = pd.read_csv(DATA_PATH)

    heatmap_data = []

    # Use one row per district
    df = df.drop_duplicates(subset=["district"])

    for _, row in df.iterrows():

        try:

            result = predict_disease(

                week_of_outbreak=row["week_of_outbreak"],
                state_ut=row["state_ut"],
                district=row["district"],
                cases=int(row["Cases"]),
                deaths=int(row["Deaths"]),
                day=int(row["day"]),
                mon=int(row["mon"]),
                year=int(row["year"]),
                preci=float(row["preci"]),
                lai=float(row["LAI"]),
                temp=float(row["Temp"])

            )

            if result["success"]:

                heatmap_data.append({

                    "state": row["state_ut"],

                    "district": row["district"],

                    "latitude": float(row["Latitude"]),

                    "longitude": float(row["Longitude"]),

                    "predicted_disease": result["predicted_disease"],

                    "confidence": result["confidence"],

                    "risk": result["risk_level"]

                })

        except Exception as e:

            print(e)

    return heatmap_data