from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import factcheck, analytics, history

app = FastAPI(
    title="Automated Fact-Checker API",
    description="Professional AI-powered misinformation detection API",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend URL
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(factcheck.router, prefix="/api", tags=["Fact Check"])
app.include_router(analytics.router, prefix="/api", tags=["Analytics"])
app.include_router(history.router, prefix="/api", tags=["History"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Automated Fact-Checker API"}
