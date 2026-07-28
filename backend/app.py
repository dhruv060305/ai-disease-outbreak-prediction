from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.predict import router as predict_router
from routes.heatmap import router as heatmap_router
from routes.statistics import router as statistics_router
from routes.analysis import router as analysis_router
# ==========================================
# Create FastAPI App
# ==========================================

app = FastAPI(
    title="AI Disease Outbreak Prediction API",
    version="1.0.0"
)

# ==========================================
# Enable CORS
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # Change this for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================
# Register Routes
# ==========================================

app.include_router(predict_router)
app.include_router(heatmap_router)
app.include_router(statistics_router)
app.include_router(analysis_router)

# ==========================================
# Home Route
# ==========================================

@app.get("/")
def home():
    return {
        "status": "Running",
        "message": "AI Disease Outbreak Prediction API 🚀"
    }