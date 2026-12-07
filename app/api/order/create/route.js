import crypto from "crypto";
import mongoose from "mongoose";
import { currentUser } from "@clerk/nextjs/server";
import connectDB from "@/config/db";
import Address from "@/models/Address";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import { HttpError, handler, ok, requireUser } from "@/lib/api";
import { parseCartKey } from "@/lib/format";
import { site } from "@/config/site";

export const dynamic = "force-dynamic";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeOrderNumber() {
  const bytes = crypto.randomBytes(7);
  return "US-" + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

export const POST = handler(async (request) => {
  const userId = await requireUser();
  const { addressId, items } = await request.json();

  if (!mongoose.isValidObjectId(addressId)) throw new HttpError("Choose a delivery address.");
  if (!items || typeof items !== "object" || Object.keys(items).length === 0) {
    throw new HttpError("Your bag is empty.");
  }

  await connectDB();

  const address = await Address.findOne({ _id: addressId, userId }).lean();
  if (!address) throw new HttpError("Choose a delivery address.");

  const lines = Object.entries(items)
    .map(([key, qty]) => ({ ...parseCartKey(key), quantity: Math.min(Math.floor(Number(qty)), 20) }))
    .filter((l) => l.quantity > 0 && mongoose.isValidObjectId(l.productId));

  const products = await Product.find({ _id: { $in: lines.map((l) => l.productId) } }).lean();
  const byId = new Map(products.map((p) => [String(p._id), p]));

  const orderItems = lines.map((line) => {
    const product = byId.get(line.productId);
    if (!product) throw new HttpError("An item in your bag is no longer available.");
    if (!product.inStock) throw new HttpError(`${product.name} is currently sold out.`);
    if (product.sizes?.length && !product.sizes.includes(line.size)) {
      throw new HttpError(`Choose a size for ${product.name}.`);
    }
    return {
      productId: String(product._id),
      name: product.name,
      image: product.image?.[0] || "",
      size: line.size,
      price: product.offerPrice,
      quantity: line.quantity,
    };
  });

  if (orderItems.length === 0) throw new HttpError("Your bag is empty.");

  const subtotal = Math.round(orderItems.reduce((s, i) => s + i.price * i.quantity, 0) * 100) / 100;
  const shipping = site.shippingFee;

  const clerkUser = await currentUser();
  const email = clerkUser?.primaryEmailAddress?.emailAddress || "";

  const order = await Order.create({
    orderNumber: makeOrderNumber(),
    userId,
    email,
    items: orderItems,
    subtotal,
    shipping,
    amount: subtotal + shipping,
    address: {
      fullName: address.fullName,
      phoneNumber: address.phoneNumber,
      street: address.street,
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      country: address.country,
    },
  });

  await User.findByIdAndUpdate(userId, { cartItems: {} });

  return ok({ message: "Order placed.", orderNumber: order.orderNumber }, 201);
});
