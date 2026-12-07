import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["contact", "made-to-measure"], required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: "", trim: true },
    message: { type: String, default: "", trim: true },
    garmentType: { type: String, default: "" },
    color: { type: String, default: "" },
    measurements: { type: String, default: "" },
    occasionDate: { type: String, default: "" },
    status: { type: String, enum: ["New", "In Progress", "Closed"], default: "New" },
  },
  { timestamps: true }
);

const Inquiry = mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);

export default Inquiry;
