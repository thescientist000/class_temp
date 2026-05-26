import type { User } from "@supabase/supabase-js";

export const allowedEmailDomain = process.env.NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN?.trim().toLowerCase();

export function isAllowedStudent(user: User | null) {
  if (!user?.email || !allowedEmailDomain) {
    return Boolean(user?.email);
  }

  return user.email.toLowerCase().endsWith(`@${allowedEmailDomain}`);
}

export function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
