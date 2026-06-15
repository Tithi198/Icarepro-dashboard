import crypto from "crypto";
import { connectDB } from "@/lib/mongodb";
import { sendPasswordResetEmail } from "@/lib/mailer";
import User from "@/models/User";

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return Response.json({ error: "Email is required." }, { status: 400 });
    }

    await connectDB();

    const user = await User.findOne({ email });

    // Always respond the same way, whether or not the user exists,
    // to avoid leaking which emails are registered.
    if (!user) {
      return Response.json({ success: true });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiry = new Date(Date.now() + 1000 * 60 * 60); // 1 hour

    user.resetToken = token;
    user.resetTokenExpiry = expiry;
    await user.save();

    const origin = req.headers.get("origin") || process.env.NEXTAUTH_URL || "";
    const resetLink = `${origin}/reset-password?token=${token}`;

    const result = await sendPasswordResetEmail({ to: user.email, resetLink });

    if (result.sent) {
      // Email was sent successfully; don't expose the link in the response.
      return Response.json({ success: true });
    }

    // No email provider configured (dev mode): return the link directly.
    return Response.json({ success: true, resetLink });
  } catch (err) {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
