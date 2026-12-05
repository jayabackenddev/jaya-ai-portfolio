import csv
import io
from docx import Document
from fastapi import HTTPException
from pypdf import PdfReader

MAX_FILE_BYTES = 10 * 1024 * 1024
MAX_TEXT_CHARS = 25000

def extract_text(filename: str, content: bytes) -> str:
    if len(content) > MAX_FILE_BYTES:
        raise HTTPException(status_code=413, detail="File size must be below 10 MB.")

    name = filename.lower()
    try:
        if name.endswith(".pdf"):
            reader = PdfReader(io.BytesIO(content))
            text = "\n".join(page.extract_text() or "" for page in reader.pages)
        elif name.endswith(".docx"):
            doc = Document(io.BytesIO(content))
            text = "\n".join(paragraph.text for paragraph in doc.paragraphs)
        elif name.endswith((".txt", ".md")):
            text = content.decode("utf-8", errors="replace")
        elif name.endswith(".csv"):
            decoded = content.decode("utf-8", errors="replace")
            rows = list(csv.reader(io.StringIO(decoded)))
            text = "\n".join(", ".join(row) for row in rows)
        else:
            raise HTTPException(
                status_code=400,
                detail="Supported formats: PDF, DOCX, TXT, MD and CSV."
            )
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not read document: {exc}")

    if not text.strip():
        raise HTTPException(
            status_code=400,
            detail="No readable text found. Scanned PDFs need OCR support."
        )
    return text[:MAX_TEXT_CHARS]
