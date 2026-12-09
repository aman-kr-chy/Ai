import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 180, index: true },
  website: { type: String, trim: true, default: "" },
  industry: { type: String, trim: true, default: "", index: true },
  city: { type: String, trim: true, default: "", index: true },
  state: { type: String, trim: true, default: "" },
  country: { type: String, trim: true, default: "" },
  employees: { type: Number, min: 0, default: 0 },
  annualRevenue: { type: Number, min: 0, default: 0 },
  companySize: { type: String, enum: ["small", "medium", "large"], default: "small", index: true },
  status: { type: String, enum: ["prospect", "customer", "inactive", "archived"], default: "prospect", index: true },
  intentScore: { type: Number, min: 0, max: 100, default: 0, index: true },
  intentLevel: { type: String, enum: ["low", "medium", "high"], default: "low", index: true },
  lastActivityAt: { type: Date, default: null },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

companySchema.index({ name: "text", industry: "text", city: "text" });
export default mongoose.models.Company || mongoose.model("Company", companySchema);