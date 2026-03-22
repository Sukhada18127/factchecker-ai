import os
import json
from google import genai
from google.genai import types
from dotenv import load_dotenv
from vector_db.client import ChromaDBClient
from models.embeddings import EmbeddingModel
from nlp.pipeline import NLPPipeline

load_dotenv()

class FactCheckerEngine:
    def __init__(self, vectordb_client: ChromaDBClient):
        self.db = vectordb_client
        self.nlp = NLPPipeline()
        self.embedding_model = EmbeddingModel()
        self.client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

    def process_claim(self, raw_text: str, given_lang: str = None) -> dict:
        # 1. Cleaning & Extracting
        clean_text = self.nlp.clean_text(raw_text)
        extracted_claim = self.nlp.extract_claim(clean_text)
        
        # 2. Embedding for Fact Retrieval
        embedding = self.embedding_model.generate_embedding(extracted_claim)
        
        # 3. Vector Search
        results = self.db.search_similar(embedding, n_results=3)
        
        facts_context = []
        matched_fact_statement = None
        verified_source_link = None
        
        if results and results["documents"] and results["documents"][0]:
            matched_fact_statement = results["documents"][0][0]
            first_meta = results["metadatas"][0][0]
            verified_source_link = first_meta.get("source_url")
            
            for i, doc in enumerate(results["documents"][0]):
                meta = results["metadatas"][0][i]
                facts_context.append(f"Fact {i+1}: {doc} (Verdict: {meta.get('verdict')})")
        
        facts_str = "\n".join(facts_context) if facts_context else "No facts found."
        
        # 4. LLM Evaluation
        system_prompt = f"""You are an advanced fact-checking AI.

Instructions:
- Return ONLY valid JSON (no extra text)
- Match only semantically related facts from the DATABASE FACTS AVAILABLE below.
- If no match → "None"

Format:
{{
  "verdict": "True | False | Misleading",
  "confidence": 0-100,
  "matched_fact": "string or None",
  "explanation": "short scientific explanation"
}}

Claim: "{raw_text}"
DATABASE FACTS AVAILABLE:
{facts_str}
"""
        
        try:
            response = self.client.models.generate_content(
                model='gemini-2.5-flash-lite',
                contents=system_prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                )
            )
            llm_result = json.loads(response.text)
            
            matched = llm_result.get("matched_fact", "None")
            if str(matched).lower() == "none" or "no relevant" in str(matched).lower():
                final_fact = None
            else:
                final_fact = matched
            
            # Handling 0-100 confidence scale
            try:
                conf_val = float(llm_result.get("confidence", 0))
                if conf_val > 1.0:
                    conf_val = conf_val / 100.0  # Normalize to 0.0-1.0 for internal consistency if needed
            except (ValueError, TypeError):
                conf_val = 0.0

            debug_res = {
                "verdict": llm_result.get("verdict", "Unknown"),
                "confidence": conf_val,
                "language": given_lang or "Unknown",
                "extracted_claim": extracted_claim,
                "interpretations": [],
                "final_explanation": llm_result.get("explanation", ""),
                "verified_source_link": verified_source_link if final_fact else None,
                "matched_fact_statement": final_fact
            }
            return debug_res
        except Exception as e:
            error_msg = f"Fact-checking error: {str(e)}"
            # Accessing response.text only if response is defined
            try:
                if 'response' in locals() and response and hasattr(response, 'text'):
                    error_msg += f"\n\nLLM Response: {response.text}"
            except:
                pass
                
            return {
                "verdict": "Error",
                "confidence": 0.0,
                "language": given_lang or "Unknown",
                "extracted_claim": extracted_claim,
                "interpretations": [],
                "final_explanation": error_msg,
                "verified_source_link": None,
                "matched_fact_statement": None
            }
