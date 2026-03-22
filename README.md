# FactChecker AI 🛡️

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript)](https://www.typescriptlang.org/)

An advanced, AI-powered misinformation detection system that verifies claims against a database of verified facts using Retrieval-Augmented Generation (RAG).

## 📊 Overview

**FactChecker AI** is designed to battle misinformation by providing instant, scientifically-backed verification of claims. It leverages high-performance vector search and state-of-the-art LLMs to provide not just a verdict, but a detailed explanation.

## 🚀 Features

- **Real-Time Verification**: Instantly check social media claims, news snippets, or any text.
- **RAG-Powered Analysis**: Beyond simple keyword matching, the AI retrieves contextually relevant facts from a high-performance vector database (ChromaDB).
- **Advanced Reasoning**: Powered by Google Gemini (1.5 Flash/Lite), providing short scientific explanations for every verdict.
- **Multilingual Support**: Supports claims in English, Hindi, and Marathi.
- **Professional UI**: A sleek, modern dashboard built with Next.js for high-speed interaction.

## 📸 Screenshots

![Dashboard Screenshot](https://via.placeholder.com/800x450?text=FactChecker+AI+Dashboard)
*Note: Replace this with your actual dashboard screenshot.*

## 🛠️ Tech Stack

- **Backend**: FastAPI (Python)
- **Frontend**: Next.js (TypeScript/React)
- **Styling**: Tailwind CSS
- **LLM**: Google Gemini SDK (`google-genai`)
- **Vector Database**: ChromaDB
- **NLP**: Sentence Transformers (`paraphrase-multilingual-mpnet-base-v2`)

## 📋 Prerequisites

- Python 3.9+
- Node.js 18+
- Google Gemini API Key

## ⚙️ Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/factchecker-ai.git
cd factchecker-ai
```

### 2. Backend Setup
```bash
# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate  # On Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Edit .env and add your GEMINI_API_KEY
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

## 🏃 Running the Application

### Start the Backend
```bash
# In the root directory
python -m uvicorn api.main:app --host 127.0.0.1 --port 8000
```

### Start the Frontend
```bash
# In the frontend directory
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing
Check the `tests/` directory for verification scripts:
- `test_api_direct.py`: End-to-end API verification.
- `test_models.py`: List available Gemini models.

## 🔮 Future Improvements

- [ ] **Automated Fact Scraping**: Integrate live news scrapers for real-time fact ingestion.
- [ ] **Browser Extension**: Fact-check claims directly on social media platforms.
- [ ] **User Feedback Loop**: Allow users to flag incorrect verdicts to refine the AI model.
- [ ] **Advanced Analytics**: Detailed reporting on misinformation trends.

## 📄 License
This project is licensed under the [MIT License](LICENSE).

## 🤝 Contributing
Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.
