import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true, maxlength: 80 },
  lastName: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, lowercase: true, trim: true, default: "", index: true },
  phone: { type: String, trim: true, default: "" },
  title: { type: String, trim: true, default: "" },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true, index: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

contactSchema.index({ firstName: "text", lastName: "text", email: "text" });
export default mongoose.models.Contact || mongoose.model("Contact", contactSchema);