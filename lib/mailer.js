import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

/**
 * Sends a password reset email.
 * If RESEND_API_KEY is not configured, this is a no-op and the caller
 * should fall back to returning the link directly (dev mode).
 */
export async function sendPasswordResetEmail({ to, resetLink }) {
  if (!resend) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const from = process.env.EMAIL_FROM || "ICarePro <onboarding@resend.dev>";

  await resend.emails.send({
    from,
    to,
    subject: "Reset your ICarePro password",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #17b978;">Reset your password</h2>
        <p>We received a request to reset the password for your ICarePro account.</p>
        <p>Click the button below to choose a new password. This link will expire in 1 hour.</p>
        <p style="text-align: center; margin: 32px 0;">
          <a href="${resetLink}" style="background: #17b978; color: #fff; padding: 14px 28px; border-radius: 999px; text-decoration: none; font-weight: bold; display: inline-block;">
            Reset Password
          </a>
        </p>
        <p>If you didn't request this, you can safely ignore this email.</p>
        <p style="color: #888; font-size: 12px;">If the button doesn't work, copy and paste this link into your browser:<br/>${resetLink}</p>
      </div>
    `,
  });

  return { sent: true };
}
