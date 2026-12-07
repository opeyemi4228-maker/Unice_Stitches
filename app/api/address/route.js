import connectDB from "@/config/db";
import Address from "@/models/Address";
import { HttpError, clean, handler, ok, requireUser } from "@/lib/api";

export const dynamic = "force-dynamic";

export const GET = handler(async () => {
  const userId = await requireUser();
  await connectDB();
  const addresses = await Address.find({ userId }).sort({ createdAt: -1 }).lean();
  return ok({ addresses: addresses.map((a) => ({ ...a, _id: String(a._id) })) });
});

export const POST = handler(async (request) => {
  const userId = await requireUser();
  const body = await request.json();

  const address = {
    userId,
    fullName: clean(body.fullName, 100),
    phoneNumber: clean(body.phoneNumber, 30),
    street: clean(body.street, 300),
    city: clean(body.city, 100),
    state: clean(body.state, 100),
    postalCode: clean(body.postalCode, 20),
    country: clean(body.country, 100),
  };

  const required = ["fullName", "phoneNumber", "street", "city", "state", "country"];
  if (required.some((k) => !address[k])) throw new HttpError("Please fill in every required field.");
  if (!/^[+\d][\d\s()-]{6,}$/.test(address.phoneNumber)) throw new HttpError("Enter a valid phone number.");

  await connectDB();
  if ((await Address.countDocuments({ userId })) >= 20) {
    throw new HttpError("You have reached the limit of saved addresses.");
  }
  const created = await Address.create(address);
  return ok({ message: "Address saved.", address: { ...created.toObject(), _id: String(created._id) } }, 201);
});
