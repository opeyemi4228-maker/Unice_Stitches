import mongoose from "mongoose";
import { ORDER_STATUSES } from "@/config/site";

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String, default: "" },
    size: { type: String, default: "" },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    shipping: { type: Number, required: true, default: 0 },
    amount: { type: Number, required: true },
    address: {
      fullName: String,
      phoneNumber: String,
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    status: { type: String, enum: ORDER_STATUSES, default: "Order Placed" },
    paymentMethod: { type: String, default: "Pay on delivery" },
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

export default Order;
