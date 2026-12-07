import { currentUser } from "@clerk/nextjs/server";
import connectDB from "@/config/db";
import User from "@/models/User";
import { handler, ok, requireUser } from "@/lib/api";

export const dynamic = "force-dynamic";

// Returns the signed-in customer's record, creating it if the Clerk
// webhook has not synced it yet.
export const GET = handler(async () => {
  const userId = await requireUser();
  await connectDB();

  let user = await User.findById(userId).lean();
  if (!user) {
    const clerkUser = await currentUser();
    user = await User.findByIdAndUpdate(
      userId,
      {
        _id: userId,
        name: [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean).join(" "),
        email: clerkUser?.primaryEmailAddress?.emailAddress || "",
        imageUrl: clerkUser?.imageUrl || "",
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();
  }

  return ok({ user: { ...user, cartItems: user.cartItems || {} } });
});
