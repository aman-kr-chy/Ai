import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  eventId: { type: String, required: true, unique: true, trim: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true, index: true },
  visitorId: { type: String, trim: true, default: "" },
  eventType: {
    type: String,
    enum: ["homepage_visit", "product_page_visit", "pricing_page_visit", "brochure_download", "contact_form_submit", "repeat_visit", "demo_request"],
    required: true,
    index: true
  },
  pagePath: { type: String, trim: true, default: "" },
  points: { type: Number, min: 0, max: 100, required: true },
  occurredAt: { type: Date, default: Date.now, index: true },
  metadata: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });

activitySchema.index({ companyId: 1, occurredAt: -1 });
export default mongoose.models.Activity || mongoose.model("Activity", activitySchema);