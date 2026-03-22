import re
from langdetect import detect

class NLPPipeline:
    def __init__(self):
        pass

    def clean_text(self, text: str) -> str:
        # Basic cleaning: remove extra whitespace, URLs etc.
        text = re.sub(r'http\S+', '', text)
        text = re.sub(r'\s+', ' ', text)
        return text.strip()

    def detect_language(self, text: str) -> str:
        try:
            return detect(text)
        except:
            return "unknown"

    def extract_claim(self, text: str) -> str:
        # In a real scenario, use LLM or summarization model.
        # Here we do a simplified assumption that the text is the claim, or take the first sentence.
        cleaned = self.clean_text(text)
        sentences = cleaned.split('.')
        return sentences[0] if sentences else cleaned
