import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    fullName: { type: String, required: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
    street: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    postalCode: { type: String, default: "", trim: true },
    country: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Address = mongoose.models.Address || mongoose.model("Address", addressSchema);

export default Address;
