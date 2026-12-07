import { cache } from "react";
import mongoose from "mongoose";
import connectDB from "@/config/db";
import Product from "@/models/Product";
import { catalog } from "@/lib/catalog";

export const HOUSE_SELLER = "house";

export function serializeProduct(doc) {
  return {
    _id: String(doc._id),
    name: doc.name,
    description: doc.description,
    details: doc.details || "",
    category: doc.category,
    price: Number(doc.price),
    offerPrice: Number(doc.offerPrice),
    image: doc.image || [],
    sizes: doc.sizes || [],
    inStock: doc.inStock !== false,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

const catalogProducts = () => catalog.map((p) => serializeProduct({ ...p, inStock: true }));

async function ensureSeeded() {
  const count = await Product.estimatedDocumentCount();
  if (count === 0) {
    await Product.insertMany(catalog.map((p) => ({ ...p, userId: HOUSE_SELLER })));
  }
}

// All products, newest first. Falls back to the house catalog if the
// database is unavailable, so browsing keeps working.
export const getProducts = cache(async () => {
  try {
    await connectDB();
    await ensureSeeded();
    const docs = await Product.find({}).sort({ createdAt: -1, _id: -1 }).lean();
    return docs.map(serializeProduct);
  } catch (error) {
    console.error("[products] falling back to house catalog:", error.message);
    return catalogProducts();
  }
});

export const getProduct = cache(async (id) => {
  if (!mongoose.isValidObjectId(id)) return null;
  const products = await getProducts();
  return products.find((p) => p._id === id) || null;
});
