import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  description: { type: String, trim: true, default: "", maxlength: 3000 },
  status: { type: String, enum: ["pending", "in_progress", "completed", "cancelled"], default: "pending", index: true },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  dueAt: { type: Date, default: null, index: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", default: null },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: "Lead", default: null }
}, { timestamps: true });

taskSchema.index({ assignedTo: 1, status: 1, dueAt: 1 });
export default mongoose.models.Task || mongoose.model("Task", taskSchema);