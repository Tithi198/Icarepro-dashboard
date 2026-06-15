
export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/((?!login|register|forgot-password|reset-password|api/auth|api/register|api/forgot-password|api/reset-password).*)"],
};
