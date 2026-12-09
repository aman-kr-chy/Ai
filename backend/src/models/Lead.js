import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true, index: true },
  contactId: { type: mongoose.Schema.Types.ObjectId, ref: "Contact", default: null },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  status: {
    type: String,
    enum: ["new", "contacted", "qualified", "proposal", "negotiation", "converted", "lost"],
    default: "new",
    index: true
  },
  source: { type: String, trim: true, default: "manual" },
  expectedValue: { type: Number, min: 0, default: 0 },
  notes: { type: String, maxlength: 5000, default: "" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  convertedAt: { type: Date, default: null }
}, { timestamps: true });

leadSchema.index({ assignedTo: 1, status: 1, updatedAt: -1 });
export default mongoose.models.Lead || mongoose.model("Lead", leadSchema);