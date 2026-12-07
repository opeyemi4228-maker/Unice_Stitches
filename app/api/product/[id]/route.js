import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import connectDB from "@/config/db";
import Product from "@/models/Product";
import { serializeProduct } from "@/lib/products";
import { HttpError, handler, ok, requireSeller } from "@/lib/api";

export const dynamic = "force-dynamic";

async function findProduct(params) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) throw new HttpError("Product not found.", 404);
  await connectDB();
  const product = await Product.findById(id);
  if (!product) throw new HttpError("Product not found.", 404);
  return product;
}

export const PATCH = handler(async (request, { params }) => {
  await requireSeller();
  const product = await findProduct(params);
  const body = await request.json();

  if (typeof body.inStock === "boolean") product.inStock = body.inStock;
  if (body.price !== undefined) product.price = Number(body.price);
  if (body.offerPrice !== undefined) product.offerPrice = Number(body.offerPrice);

  if (!(product.price > 0) || !(product.offerPrice > 0) || product.offerPrice > product.price) {
    throw new HttpError("Sale price must be above zero and no higher than the price.");
  }

  await product.save();
  revalidatePath("/", "layout");
  return ok({ product: serializeProduct(product.toObject()) });
});

export const DELETE = handler(async (_request, { params }) => {
  await requireSeller();
  const product = await findProduct(params);
  await product.deleteOne();
  revalidatePath("/", "layout");
  return ok({ message: "Product removed." });
});
