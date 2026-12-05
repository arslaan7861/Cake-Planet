from email.message import EmailMessage
import aiosmtplib

from app.config.settings import settings
from app.utils.logger import logger

class EmailService:
    """Service to handle asynchronous email sending via SMTP."""

    @staticmethod
    async def send_otp_email(to_email: str, otp_code: str) -> None:
        """
        Send an OTP code securely using configured SMTP settings.
        This should be executed via a BackgroundTask.
        """
        # If SMTP is not configured, fallback to mock logging
        if not settings.smtp.smtp_host or not settings.smtp.smtp_user:
            logger.info(f"Mock Email -> To: {to_email} | OTP: {otp_code} | Valid for 5 minutes.")
            return

        message = EmailMessage()
        message["From"] = settings.smtp.smtp_from_email
        message["To"] = to_email
        message["Subject"] = "Your Air Scanner Verification Code"

        content = f"""
        <html>
            <body>
                <h2>Welcome to Air Scanner!</h2>
                <p>Your verification code is: <strong>{otp_code}</strong></p>
                <p>This code will expire in 5 minutes.</p>
                <br />
                <p>If you didn't request this, please ignore this email.</p>
            </body>
        </html>
        """
        message.set_content("Please enable HTML to view this message.")
        message.add_alternative(content, subtype="html")

        try:
            await aiosmtplib.send(
                message,
                hostname=settings.smtp.smtp_host,
                port=settings.smtp.smtp_port,
                username=settings.smtp.smtp_user,
                password=settings.smtp.smtp_password,
                start_tls=True if settings.smtp.smtp_port == 587 else False,
                use_tls=True if settings.smtp.smtp_port == 465 else False,
            )
            logger.info(f"Successfully sent OTP email to {to_email}")
        except Exception as e:
            logger.error(f"Failed to send email to {to_email}: {e}")
            # We don't raise an exception here because this runs in the background.
            # Failing to send an email shouldn't crash the server process.
