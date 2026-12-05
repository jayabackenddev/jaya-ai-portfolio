import re
import smtplib
from email.message import EmailMessage
from fastapi import APIRouter, Form, HTTPException
from app.core.config import (
    SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, NOTIFICATION_EMAIL
)

router = APIRouter(prefix="/api", tags=["contact"])

@router.post("/contact")
async def contact(
    name: str = Form(...),
    email: str = Form(...),
    message: str = Form(""),
    consent: bool = Form(False)
):
    name = name.strip()[:120]
    email = email.strip()[:254]
    message = message.strip()[:3000]

    if not name:
        raise HTTPException(status_code=400, detail="Please enter your name.")
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        raise HTTPException(status_code=400, detail="Please enter a valid email address.")
    if not consent:
        raise HTTPException(status_code=400, detail="Please confirm that Jaya may contact you.")
    if not all([SMTP_HOST, SMTP_USER, SMTP_PASSWORD]):
        raise HTTPException(status_code=503, detail="Email notifications are not configured yet.")

    mail = EmailMessage()
    mail["Subject"] = f"Portfolio callback request from {name}"
    mail["From"] = SMTP_USER
    mail["To"] = NOTIFICATION_EMAIL
    mail.set_content(
        f"New portfolio callback request\n\nName: {name}\nEmail: {email}\n"
        f"Message: {message}\nConsent to contact: Yes\n"
    )

    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.send_message(mail)
    except Exception:
        raise HTTPException(status_code=502, detail="Could not send the notification. Please try again later.")

    return {"success": True, "message": "Your request has been sent to Jaya."}
