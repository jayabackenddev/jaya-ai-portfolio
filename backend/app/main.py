from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.chat import router as chat_router
from app.routes.contact import router as contact_router

app = FastAPI(title="Jaya AI Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

app.include_router(chat_router)
app.include_router(contact_router)

@app.get("/")
def root():
    return {"status": "online", "service": "Jaya AI Portfolio API"}

@app.get("/api/health")
def health():
    return {"status": "healthy"}
