from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from data import get_district_data

# Initialize FastAPI app
app = FastAPI(
    title="Agri Analytics API",
    description="AI-powered crop recommendation system for Tamil Nadu",
    version="1.0.0"
)

# Add CORS middleware to allow requests from frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify frontend URL instead
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class RecommendationRequest(BaseModel):
    district: str

# Response model
class CropRecommendation(BaseModel):
    crop: str
    expected_yield: str

class RecommendationResponse(BaseModel):
    district: str
    recommended_crops: list[CropRecommendation]
    soil_type: str
    avg_rainfall: str
    avg_temperature: str

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "Agri Analytics API is running",
        "status": "healthy",
        "endpoints": {
            "recommend": "POST /recommend"
        }
    }

@app.post("/recommend", response_model=RecommendationResponse)
async def get_crop_recommendation(request: RecommendationRequest):
    """
    Get crop recommendations for a Tamil Nadu district.
    
    Parameters:
    - district: Name of the district in Tamil Nadu
    
    Returns:
    - Recommended crops with expected yield
    - Soil type
    - Average rainfall
    - Temperature range
    """
    district_data = get_district_data(request.district)
    
    if not district_data:
        raise HTTPException(
            status_code=404,
            detail=f"District '{request.district}' not found. Available districts: Coimbatore, Thanjavur, Madurai, Salem, Tirunelveli, Chengalpattu, Erode, Virudhunagar"
        )
    
    # Format the response
    response = RecommendationResponse(
        district=district_data["district"],
        recommended_crops=[
            CropRecommendation(crop=crop["crop"], expected_yield=crop["expected_yield"])
            for crop in district_data["recommended_crops"]
        ],
        soil_type=district_data["soil_type"],
        avg_rainfall=district_data["avg_rainfall"],
        avg_temperature=district_data["avg_temperature"]
    )
    
    return response

@app.get("/districts")
async def get_all_districts():
    """Get all available districts"""
    from data import TAMIL_NADU_DATA
    return {
        "districts": list(TAMIL_NADU_DATA.keys()),
        "count": len(TAMIL_NADU_DATA)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
