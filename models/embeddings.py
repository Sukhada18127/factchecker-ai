from sentence_transformers import SentenceTransformer
import os

class EmbeddingModel:
    def __init__(self, model_name=None):
        if model_name is None:
            model_name = os.getenv("EMBEDDING_MODEL_NAME", "sentence-transformers/paraphrase-multilingual-mpnet-base-v2")
        self.model = SentenceTransformer(model_name)

    def generate_embedding(self, text: str) -> list:
        # Returns a list of floats representing the generated embedding
        return self.model.encode(text).tolist()
