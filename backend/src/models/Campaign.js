import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 180 },
  description: { type: String, trim: true, default: "" },
  channel: { type: String, enum: ["email", "linkedin", "event", "webinar", "other"], default: "email" },
  status: { type: String, enum: ["draft", "scheduled", "active", "completed", "paused"], default: "draft", index: true },
  startAt: { type: Date, default: null },
  endAt: { type: Date, default: null },
  budget: { type: Number, min: 0, default: 0 },
  audienceFilters: {
    industry: { type: String, default: "" },
    city: { type: String, default: "" },
    companySize: { type: String, enum: ["", "small", "medium", "large"], default: "" },
    minIntentScore: { type: Number, min: 0, max: 100, default: 0 }
  },
  audienceCount: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.models.Campaign || mongoose.model("Campaign", campaignSchema);