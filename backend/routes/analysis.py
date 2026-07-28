from fastapi import APIRouter
import pandas as pd
import os

router = APIRouter(
    prefix="/analysis",
    tags=["Analysis"]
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
# Analysis API
# =====================================================

@router.get("/")
def analysis():

    df = pd.read_csv(DATA_PATH)

    # Fill missing deaths
    df["Deaths"] = df["Deaths"].fillna(0)

    # --------------------------------------------
    # Disease Distribution
    # --------------------------------------------

    disease_distribution = (
        df.groupby("Disease")["Cases"]
        .sum()
        .reset_index()
        .rename(columns={
            "Disease": "name",
            "Cases": "cases"
        })
        .to_dict(orient="records")
    )

    # --------------------------------------------
    # Monthly Cases
    # --------------------------------------------

    monthly_cases = (
        df.groupby("mon")["Cases"]
        .sum()
        .reset_index()
        .rename(columns={
            "mon": "month",
            "Cases": "cases"
        })
        .to_dict(orient="records")
    )

    # --------------------------------------------
    # State Wise Cases
    # --------------------------------------------

    state_cases = (
        df.groupby("state_ut")["Cases"]
        .sum()
        .reset_index()
        .rename(columns={
            "state_ut": "state",
            "Cases": "cases"
        })
        .sort_values(by="cases", ascending=False)
        .head(10)
        .to_dict(orient="records")
    )

    # --------------------------------------------
    # Top Districts
    # --------------------------------------------

    top_districts = (
        df.groupby("district")["Cases"]
        .sum()
        .reset_index()
        .rename(columns={
            "district": "district",
            "Cases": "cases"
        })
        .sort_values(by="cases", ascending=False)
        .head(10)
        .to_dict(orient="records")
    )

    # --------------------------------------------
    # Rainfall vs Cases
    # --------------------------------------------

    rainfall_analysis = df[
        ["preci", "Cases"]
    ].rename(columns={
        "preci": "rainfall",
        "Cases": "cases"
    }).to_dict(orient="records")

    # --------------------------------------------
    # Temperature vs Cases
    # --------------------------------------------

    temperature_analysis = df[
        ["Temp", "Cases"]
    ].rename(columns={
        "Temp": "temperature",
        "Cases": "cases"
    }).to_dict(orient="records")

    # --------------------------------------------
    # Death Analysis
    # --------------------------------------------

    death_analysis = (
        df.groupby("Disease")["Deaths"]
        .sum()
        .reset_index()
        .rename(columns={
            "Disease": "disease",
            "Deaths": "deaths"
        })
        .to_dict(orient="records")
    )

    # --------------------------------------------
    # Response
    # --------------------------------------------

    return {

        "disease_distribution": disease_distribution,

        "monthly_cases": monthly_cases,

        "state_cases": state_cases,

        "top_districts": top_districts,

        "rainfall_analysis": rainfall_analysis,

        "temperature_analysis": temperature_analysis,

        "death_analysis": death_analysis

    }