import connectDB from "@/config/db";
import Order from "@/models/Order";
import { handler, ok, requireSeller } from "@/lib/api";

export const dynamic = "force-dynamic";

export const GET = handler(async () => {
  await requireSeller();
  await connectDB();
  const orders = await Order.find({}).sort({ createdAt: -1 }).limit(500).lean();
  return ok({ orders: orders.map((o) => ({ ...o, _id: String(o._id) })) });
});
