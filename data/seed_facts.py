from vector_db.client import ChromaDBClient
from models.embeddings import EmbeddingModel
from scraper.base import DummyScraper
import uuid
import os

def seed():
    # Setup Vector DB
    db_path = os.getenv("CHROMADB_PATH", "./data/chroma_db")
    print(f"Initializing VectorDB at {db_path}...")
    db_client = ChromaDBClient(persist_directory=db_path)
    
    # Init Models
    print("Loading embedding model...")
    embedding_model = EmbeddingModel()
    
    # Get Data
    scraper = DummyScraper("https://example.com")
    facts = scraper.get_seed_data()
    
    print(f"Ingesting {len(facts)} verified facts into database...")
    for fact in facts:
        fact_id = str(uuid.uuid4())
        claim_text = fact["claim"]
        verdict = fact["verdict"]
        source_url = fact["source_url"]
        
        # Generate embedding
        emb = embedding_model.generate_embedding(claim_text)
        
        # Add to DB
        db_client.add_fact(
            fact_id=fact_id,
            fact_text=claim_text,
            embedding=emb,
            metadata={"verdict": verdict, "source_url": source_url}
        )
    
    print("Seeding complete.")

if __name__ == "__main__":
    seed()
