import { clerkClient } from "@clerk/nextjs/server";

// A seller is a Clerk user whose public metadata contains { "role": "seller" }.
export default async function authSeller(userId) {
  if (!userId) return false;
  try {
    const client = await clerkClient();
    const user = await client.users.getUser(userId);
    return user.publicMetadata?.role === "seller";
  } catch {
    return false;
  }
}
