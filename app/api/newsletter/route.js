import connectDB from "@/config/db";
import Subscriber from "@/models/Subscriber";
import { HttpError, clean, handler, isEmail, ok } from "@/lib/api";

export const dynamic = "force-dynamic";

export const POST = handler(async (request) => {
  const body = await request.json();
  const email = clean(body.email, 200).toLowerCase();
  if (!isEmail(email)) throw new HttpError("Enter a valid email address.");

  await connectDB();
  await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  return ok({ message: "You're on the list. Watch your inbox for new collections." });
});
