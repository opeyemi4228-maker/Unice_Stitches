import connectDB from "@/config/db";
import User from "@/models/User";
import { HttpError, handler, ok, requireUser } from "@/lib/api";

export const dynamic = "force-dynamic";

function sanitizeCart(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new HttpError("Invalid bag.");
  }
  const cart = {};
  for (const [key, qty] of Object.entries(input).slice(0, 100)) {
    const n = Math.floor(Number(qty));
    if (/^[a-f0-9]{24}\|[\w-]{0,12}$/i.test(key) && n > 0) cart[key] = Math.min(n, 20);
  }
  return cart;
}

export const POST = handler(async (request) => {
  const userId = await requireUser();
  const { cartItems } = await request.json();
  const cart = sanitizeCart(cartItems);

  await connectDB();
  await User.findByIdAndUpdate(userId, { cartItems: cart }, { upsert: true, setDefaultsOnInsert: true });
  return ok();
});
