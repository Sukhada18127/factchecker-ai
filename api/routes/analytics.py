from fastapi import APIRouter

router = APIRouter()

@router.get("/analytics")
async def get_analytics():
    # Placeholder for analytics logic
    return {
        "total_posts_analyzed": 0,
        "misinformation_percentage": 0.0,
        "language_distribution": {"en": 0, "hi": 0, "mr": 0},
        "top_repeated_claims": []
    }
