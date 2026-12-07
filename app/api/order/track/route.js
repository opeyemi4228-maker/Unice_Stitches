import connectDB from "@/config/db";
import Order from "@/models/Order";
import { HttpError, clean, handler, isEmail, ok } from "@/lib/api";

export const dynamic = "force-dynamic";

// Public lookup: needs both the order number and the email used at checkout.
export const POST = handler(async (request) => {
  const body = await request.json();
  const orderNumber = clean(body.orderNumber, 20).toUpperCase();
  const email = clean(body.email, 200).toLowerCase();

  if (!orderNumber || !isEmail(email)) throw new HttpError("Enter your order number and email.");

  await connectDB();
  const order = await Order.findOne({ orderNumber, email }).lean();
  if (!order) {
    throw new HttpError("We couldn't find an order with those details. Check them and try again.", 404);
  }

  return ok({
    order: {
      orderNumber: order.orderNumber,
      status: order.status,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      items: order.items.map(({ name, size, quantity }) => ({ name, size, quantity })),
      amount: order.amount,
      city: order.address?.city,
    },
  });
});
