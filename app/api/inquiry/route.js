import mongoose from "mongoose";
import connectDB from "@/config/db";
import Inquiry from "@/models/Inquiry";
import { HttpError, clean, handler, isEmail, ok, requireSeller } from "@/lib/api";

export const dynamic = "force-dynamic";

// Contact messages and made-to-measure requests from the public site.
export const POST = handler(async (request) => {
  const body = await request.json();

  // Hidden field that real visitors never fill in.
  if (body.company) return ok({ message: "Thank you." });

  const type = body.type === "made-to-measure" ? "made-to-measure" : "contact";
  const data = {
    type,
    name: clean(body.name, 100),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 30),
    message: clean(body.message, 3000),
    garmentType: clean(body.garmentType, 60),
    color: clean(body.color, 100),
    measurements: clean(body.measurements, 1000),
    occasionDate: clean(body.occasionDate, 20),
  };

  if (!data.name) throw new HttpError("Please tell us your name.");
  if (!isEmail(data.email)) throw new HttpError("Enter a valid email address.");
  if (type === "contact" && !data.message) throw new HttpError("Please write a message.");
  if (type === "made-to-measure" && !data.garmentType) throw new HttpError("Choose a garment type.");

  await connectDB();
  await Inquiry.create(data);

  return ok({
    message:
      type === "made-to-measure"
        ? "Request received. Our tailoring team will contact you within two working days."
        : "Message sent. We reply within one working day.",
  });
});

export const GET = handler(async () => {
  await requireSeller();
  await connectDB();
  const inquiries = await Inquiry.find({}).sort({ createdAt: -1 }).limit(300).lean();
  return ok({ inquiries: inquiries.map((i) => ({ ...i, _id: String(i._id) })) });
});

export const PATCH = handler(async (request) => {
  await requireSeller();
  const { id, status } = await request.json();
  if (!mongoose.isValidObjectId(id)) throw new HttpError("Request not found.", 404);
  if (!["New", "In Progress", "Closed"].includes(status)) throw new HttpError("Unknown status.");
  await connectDB();
  await Inquiry.findByIdAndUpdate(id, { status });
  return ok();
});
