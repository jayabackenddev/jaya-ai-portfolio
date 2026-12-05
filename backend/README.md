# FastAPI backend

1. Create and activate a virtual environment.
2. Install dependencies: `pip install -r requirements.txt`
3. Copy `.env.example` to `.env` and add your Groq key.
4. Run: `uvicorn app.main:app --reload --port 8000`
5. API docs: http://localhost:8000/docs

The contact notification endpoint requires SMTP credentials. For Gmail, create an App Password with 2-step verification enabled. Never commit `.env`.
