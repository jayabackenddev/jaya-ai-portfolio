from typing import Optional
from fastapi import APIRouter, File, Form, UploadFile
from app.services.document_service import extract_text
from app.services.groq_service import generate_answer

router = APIRouter(prefix="/api", tags=["chat"])

@router.post("/chat")
async def chat(
    message: str = Form(...),
    mode: str = Form("general"),
    history: str = Form("[]"),
    file: Optional[UploadFile] = File(None)
):
    document_text = ""
    if file:
        content = await file.read()
        document_text = extract_text(file.filename or "", content)

    answer = generate_answer(message, mode, history, document_text)
    return {"answer": answer}
