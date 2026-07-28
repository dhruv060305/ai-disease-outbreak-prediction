from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from ai.predict_model import predict_disease

router = APIRouter(
    prefix="/predict",
    tags=["Prediction"]
)


# ==========================================
# Request Model
# ==========================================

class PredictionRequest(BaseModel):
    week_of_outbreak: str
    state_ut: str
    district: str
    cases: int
    deaths: int
    day: int
    mon: int
    year: int
    preci: float
    lai: float
    temp: float


# ==========================================
# Prediction Endpoint
# ==========================================

@router.post("/")
def predict(request: PredictionRequest):

    try:

        result = predict_disease(

            week_of_outbreak=request.week_of_outbreak,

            state_ut=request.state_ut,

            district=request.district,

            cases=request.cases,

            deaths=request.deaths,

            day=request.day,

            mon=request.mon,

            year=request.year,

            preci=request.preci,

            lai=request.lai,

            temp=request.temp

        )

        if not result["success"]:
            raise HTTPException(
                status_code=400,
                detail=result
            )

        return result

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )