from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from fact_checker.engine import FactCheckerEngine
from vector_db.client import ChromaDBClient

router = APIRouter()
checker_engine = FactCheckerEngine(ChromaDBClient())

class CheckRequest(BaseModel):
    text: str
    language: Optional[str] = None

class Interpretation(BaseModel):
    dimension: str
    result: str
    explanation: str

class CheckResponse(BaseModel):
    verdict: str
    confidence: float
    language: str
    extracted_claim: str
    interpretations: Optional[List[Interpretation]] = []
    final_explanation: str
    verified_source_link: Optional[str] = None
    matched_fact_statement: Optional[str] = None

@router.post("/factcheck", response_model=CheckResponse)
async def check_fact(request: CheckRequest):
    try:
        result = checker_engine.process_claim(request.text, request.language)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
