import connectDB from "@/config/db";
import Order from "@/models/Order";
import { handler, ok, requireUser } from "@/lib/api";

export const dynamic = "force-dynamic";

export const GET = handler(async () => {
  const userId = await requireUser();
  await connectDB();
  const orders = await Order.find({ userId }).sort({ createdAt: -1 }).lean();
  return ok({ orders: orders.map((o) => ({ ...o, _id: String(o._id) })) });
});
