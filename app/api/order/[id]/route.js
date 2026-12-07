import mongoose from "mongoose";
import connectDB from "@/config/db";
import Order from "@/models/Order";
import { HttpError, handler, ok, requireSeller } from "@/lib/api";
import { ORDER_STATUSES } from "@/config/site";

export const dynamic = "force-dynamic";

export const PATCH = handler(async (request, { params }) => {
  await requireSeller();
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) throw new HttpError("Order not found.", 404);

  const { status, isPaid } = await request.json();
  const update = {};
  if (status !== undefined) {
    if (!ORDER_STATUSES.includes(status)) throw new HttpError("Unknown status.");
    update.status = status;
  }
  if (typeof isPaid === "boolean") update.isPaid = isPaid;

  await connectDB();
  const order = await Order.findByIdAndUpdate(id, update, { new: true }).lean();
  if (!order) throw new HttpError("Order not found.", 404);
  return ok({ order: { ...order, _id: String(order._id) } });
});
