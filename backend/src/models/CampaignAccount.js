import mongoose from "mongoose";

const campaignAccountSchema = new mongoose.Schema({
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign", required: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
  status: { type: String, enum: ["selected", "contacted", "responded", "converted", "excluded"], default: "selected" },
  addedAt: { type: Date, default: Date.now }
}, { timestamps: true });

campaignAccountSchema.index({ campaignId: 1, companyId: 1 }, { unique: true });
export default mongoose.models.CampaignAccount || mongoose.model("CampaignAccount", campaignAccountSchema);