import requests
from bs4 import BeautifulSoup
from typing import List, Dict

class BaseScraper:
    def __init__(self, base_url: str):
        self.base_url = base_url

    def fetch_page(self, url: str) -> str:
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            return response.text
        except requests.RequestException as e:
            print(f"Error fetching {url}: {e}")
            return ""

    def parse_facts(self, html: str) -> List[Dict]:
        """
        Extract facts from HTML. 
        Should be implemented by subclasses.
        Returns a list of dicts: {"claim": str, "verdict": str, "source_url": str}
        """
        raise NotImplementedError("Subclasses must implement parse_facts")

class DummyScraper(BaseScraper):
    def get_seed_data(self) -> List[Dict]:
        # Return static seed facts for initial testing
        return [
            {
                "claim": "RBI has issued a new 1000 rupee note.",
                "verdict": "False",
                "source_url": "https://example.com/factcheck/1"
            },
            {
                "claim": "UNESCO declared the Indian National Anthem as the best in the world.",
                "verdict": "False",
                "source_url": "https://example.com/factcheck/2"
            },
            {
                "claim": "Government is giving free laptops to all students.",
                "verdict": "False",
                "source_url": "https://example.com/factcheck/3"
            },
            {
                "claim": "Mumbai has the highest population among Indian cities.",
                "verdict": "True",
                "source_url": "https://example.com/factcheck/4"
            }
        ]
