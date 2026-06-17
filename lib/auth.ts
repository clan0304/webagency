import "server-only";
import { auth } from "@clerk/nextjs/server";

// Clerk is "on" only when a publishable key is configured. Without it (e.g. this
// dev sandbox) we fall back to a single stub user so the flow stays runnable and
// the quota path is still exercised. In production, set the keys to enforce auth.
export const clerkEnabled = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
);

export async function resolveUser(): Promise<{
  configured: boolean;
  userId: string | null;
}> {
  if (!clerkEnabled) {
    return { configured: false, userId: "dev-user" };
  }
  const { userId } = await auth();
  return { configured: true, userId: userId ?? null };
}
