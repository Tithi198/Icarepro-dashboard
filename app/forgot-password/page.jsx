"use client";

import Link from "next/link";
import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [resetLink, setResetLink] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setResetLink("");
    setLoading(true);

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setSuccess("If an account exists for that email, a reset link has been sent.");
      if (data.resetLink) setResetLink(data.resetLink);
    } catch (err) {
      setLoading(false);
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link href="/login" className="auth-back" aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>

        <h1 className="auth-title">Forgot Password</h1>
        <p className="auth-subtitle">
          Enter your email address to receive a reset link and regain access to your account.
        </p>

        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        {resetLink && (
          <div className="auth-success" style={{ wordBreak: "break-all" }}>
            No email service is configured yet, so here&apos;s your reset link:
            <br />
            <Link href={resetLink.replace(/^https?:\/\/[^/]+/, "")}>{resetLink}</Link>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <span className="auth-field-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
            </span>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Sending..." : "Continue"}
          </button>
        </form>

        <p className="auth-switch">
          Remembered your password? <Link href="/login">Sign In here</Link>
        </p>
      </div>
    </div>
  );
}
