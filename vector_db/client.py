import chromadb
from chromadb.config import Settings
import os

class ChromaDBClient:
    def __init__(self, persist_directory=None):
        if persist_directory is None:
            persist_directory = os.getenv("CHROMADB_PATH", "./data/chroma_db")
        
        self.client = chromadb.PersistentClient(path=persist_directory)
        self.collection_name = "verified_facts"
        
        # Get or create the collection for verified facts
        self.collection = self.client.get_or_create_collection(
            name=self.collection_name,
            metadata={"hnsw:space": "cosine"}
        )

    def add_fact(self, fact_id: str, fact_text: str, embedding: list, metadata: dict):
        self.collection.add(
            ids=[fact_id],
            embeddings=[embedding],
            documents=[fact_text],
            metadatas=[metadata]
        )

    def search_similar(self, query_embedding: list, n_results: int = 3):
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results
        )
        return results
