from fastapi import APIRouter
import pandas as pd
import os

router = APIRouter(
    prefix="/statistics",
    tags=["Statistics"]
)

# =====================================================
# Dataset Path
# =====================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "raw",
    "Final_data.csv"
)

# =====================================================
# Statistics API
# =====================================================

@router.get("/")
def statistics():

    df = pd.read_csv(DATA_PATH)

    total_cases = int(df["Cases"].sum())

    total_deaths = int(df["Deaths"].fillna(0).sum())

    affected_states = int(df["state_ut"].nunique())

    affected_districts = int(df["district"].nunique())

    total_diseases = int(df["Disease"].nunique())

    top_disease = (
        df["Disease"]
        .value_counts()
        .idxmax()
    )

    highest_cases = int(df["Cases"].max())

    average_temperature = round(
        df["Temp"].mean(),
        2
    )

    average_rainfall = round(
        df["preci"].mean(),
        2
    )

    return {

        "total_cases": total_cases,

        "total_deaths": total_deaths,

        "affected_states": affected_states,

        "affected_districts": affected_districts,

        "total_diseases": total_diseases,

        "top_disease": top_disease,

        "highest_cases": highest_cases,

        "average_temperature": average_temperature,

        "average_rainfall": average_rainfall

    }