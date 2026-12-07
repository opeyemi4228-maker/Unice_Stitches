import { v2 as cloudinary } from "cloudinary";
import { revalidatePath } from "next/cache";
import connectDB from "@/config/db";
import Product from "@/models/Product";
import { serializeProduct } from "@/lib/products";
import { HttpError, clean, handler, ok, requireSeller } from "@/lib/api";
import { KIDS_SIZES, SIZES } from "@/config/site";

export const dynamic = "force-dynamic";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const MAX_FILE_BYTES = 8 * 1024 * 1024;

function upload(buffer) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ resource_type: "image", folder: "unice-stitches/products" }, (error, result) =>
        error ? reject(error) : resolve(result)
      )
      .end(buffer);
  });
}

export const POST = handler(async (request) => {
  const userId = await requireSeller();
  const form = await request.formData();

  const name = clean(form.get("name"), 120);
  const description = clean(form.get("description"), 3000);
  const details = clean(form.get("details"), 1000);
  const category = clean(form.get("category"), 10);
  const price = Number(form.get("price"));
  const offerPriceRaw = form.get("offerPrice");
  const offerPrice = offerPriceRaw ? Number(offerPriceRaw) : price;
  const allowedSizes = category === "Kids" ? KIDS_SIZES : SIZES;
  const sizes = form.getAll("sizes").map(String).filter((s) => allowedSizes.includes(s));

  if (!name || !description) throw new HttpError("Name and description are required.");
  if (!["Women", "Men", "Kids"].includes(category)) throw new HttpError("Choose a category.");
  if (!(price > 0)) throw new HttpError("Enter a valid price.");
  if (!(offerPrice > 0) || offerPrice > price) {
    throw new HttpError("Sale price must be above zero and no higher than the price.");
  }

  const files = form.getAll("images").filter((f) => f && typeof f === "object" && f.size > 0);
  if (files.length === 0) throw new HttpError("Add at least one product photo.");
  for (const file of files) {
    if (!file.type?.startsWith("image/")) throw new HttpError("Photos must be image files.");
    if (file.size > MAX_FILE_BYTES) throw new HttpError("Each photo must be under 8 MB.");
  }

  const uploads = await Promise.all(
    files.slice(0, 4).map(async (file) => upload(Buffer.from(await file.arrayBuffer())))
  );

  await connectDB();
  const product = await Product.create({
    userId,
    name,
    description,
    details,
    category,
    price,
    offerPrice,
    sizes,
    image: uploads.map((u) => u.secure_url),
  });

  revalidatePath("/", "layout");
  return ok({ message: "Product added.", product: serializeProduct(product.toObject()) }, 201);
});
