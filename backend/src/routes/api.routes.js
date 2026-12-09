import { Router } from "express";
import mongoose from "mongoose";
import User from "../models/User.js";
import Company from "../models/Company.js";
import Contact from "../models/Contact.js";
import Lead from "../models/Lead.js";
import Activity from "../models/Activity.js";
import Campaign from "../models/Campaign.js";
import CampaignAccount from "../models/CampaignAccount.js";
import Task from "../models/Task.js";
import Notification from "../models/Notification.js";
import { authenticate, allowRoles, signToken } from "../middleware/auth.js";
import { createNotification } from "../services/notificationService.js";

const router = Router();
const managers = ["admin", "sales_manager"];
const marketers = ["admin", "marketing_manager"];
const privileged = ["admin", "sales_manager", "marketing_manager"];
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const validId = (id) => mongoose.isValidObjectId(id);
const pageOptions = (query) => ({ page: Math.max(1, Number(query.page) || 1), limit: Math.min(100, Math.max(1, Number(query.limit) || 20)) });
const paginated = async (Model, filter, query, populate = "") => {
  const { page, limit } = pageOptions(query);
  const [items, total] = await Promise.all([
    Model.find(filter).populate(populate).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Model.countDocuments(filter)
  ]);
  return { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
};
const send = (res, data, status = 200) => res.status(status).json({ success: true, data });
const leadFilter = (req) => req.user.role === "sales_rep" ? { assignedTo: req.user._id } : {};
const taskFilter = (req) => req.user.role === "sales_rep" ? { assignedTo: req.user._id } : {};

router.post("/auth/login", asyncRoute(async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  if (!email || !password) return res.status(400).json({ success: false, message: "Email and password are required." });
  const user = await User.findOne({ email }).select("+password");
  if (!user || !user.isActive || !(await user.comparePassword(password))) return res.status(401).json({ success: false, message: "Invalid email or password." });
  const token = signToken(user);
  res.cookie("marketpulse_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 86400000 });
  return send(res, { user: user.toJSON() });
}));
router.post("/auth/logout", (req, res) => {
  res.clearCookie("marketpulse_session", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  return send(res, { message: "Logged out." });
});
router.get("/auth/me", authenticate, (req, res) => send(res, { user: req.user }));

router.post("/users", authenticate, allowRoles("admin"), asyncRoute(async (req, res) => {
  const { name, email, password, role = "sales_rep" } = req.body;
  if (!name || !email || !password || password.length < 8) return res.status(400).json({ success: false, message: "Name, email, and password (8+ characters) are required." });
  if (!["admin", "sales_manager", "sales_rep", "marketing_manager"].includes(role)) return res.status(400).json({ success: false, message: "Invalid role." });
  const user = await User.create({ name, email, password, role });
  return send(res, { user }, 201);
}));
router.get("/users", authenticate, allowRoles("admin", "sales_manager"), asyncRoute(async (req, res) => {
  const filter = req.user.role === "sales_manager" ? { role: "sales_rep", isActive: true } : {};
  return send(res, await paginated(User, filter, req.query));
}));

router.get("/companies", authenticate, asyncRoute(async (req, res) => {
  const filter = {};
  if (req.query.search) filter.name = { $regex: String(req.query.search).slice(0, 80), $options: "i" };
  if (req.query.industry) filter.industry = req.query.industry;
  if (req.query.city) filter.city = new RegExp(String(req.query.city).slice(0, 60), "i");
  if (req.query.size) filter.companySize = req.query.size;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.minIntent) filter.intentScore = { $gte: Math.max(0, Number(req.query.minIntent) || 0) };
  if (req.user.role === "sales_rep") filter._id = { $in: await Lead.distinct("companyId", { assignedTo: req.user._id }) };
  return send(res, await paginated(Company, filter, req.query, "createdBy"));
}));
router.post("/companies", authenticate, allowRoles(...managers), asyncRoute(async (req, res) => {
  const body = { ...req.body }; delete body.intentScore; delete body.intentLevel; delete body.createdBy;
  return send(res, { company: await Company.create({ ...body, createdBy: req.user._id }) }, 201);
}));
router.get("/companies/:id", authenticate, asyncRoute(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid company ID." });
  const company = await Company.findById(req.params.id);
  if (!company) return res.status(404).json({ success: false, message: "Company not found." });
  if (req.user.role === "sales_rep" && !(await Lead.exists({ companyId: company._id, assignedTo: req.user._id }))) return res.status(403).json({ success: false, message: "Account not assigned to you." });
  const [contacts, leads, recentActivities] = await Promise.all([
    Contact.find({ companyId: company._id }).sort({ createdAt: -1 }),
    Lead.find({ companyId: company._id }).populate("assignedTo", "name email role"),
    Activity.find({ companyId: company._id }).sort({ occurredAt: -1 }).limit(20)
  ]);
  return send(res, { company, contacts, leads, recentActivities });
}));
router.patch("/companies/:id", authenticate, allowRoles(...managers), asyncRoute(async (req, res) => {
  const updates = { ...req.body }; delete updates.intentScore; delete updates.intentLevel; delete updates.createdBy;
  const company = await Company.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!company) return res.status(404).json({ success: false, message: "Company not found." });
  return send(res, { company });
}));
router.delete("/companies/:id", authenticate, allowRoles("admin"), asyncRoute(async (req, res) => {
  const company = await Company.findByIdAndUpdate(req.params.id, { status: "archived" }, { new: true });
  if (!company) return res.status(404).json({ success: false, message: "Company not found." });
  return send(res, { company, message: "Company archived." });
}));

router.get("/contacts", authenticate, asyncRoute(async (req, res) => {
  const filter = {};
  if (req.query.companyId) filter.companyId = req.query.companyId;
  if (req.query.search) filter.$or = ["firstName", "lastName", "email"].map((key) => ({ [key]: new RegExp(String(req.query.search).slice(0, 80), "i") }));
  if (req.user.role === "sales_rep") filter.companyId = { $in: await Lead.distinct("companyId", { assignedTo: req.user._id }) };
  return send(res, await paginated(Contact, filter, req.query, "companyId"));
}));
router.post("/contacts", authenticate, allowRoles(...managers), asyncRoute(async (req, res) => {
  if (!(await Company.exists({ _id: req.body.companyId }))) return res.status(400).json({ success: false, message: "A valid companyId is required." });
  return send(res, { contact: await Contact.create({ ...req.body, createdBy: req.user._id }) }, 201);
}));
router.patch("/contacts/:id", authenticate, allowRoles(...managers), asyncRoute(async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!contact) return res.status(404).json({ success: false, message: "Contact not found." });
  return send(res, { contact });
}));
router.delete("/contacts/:id", authenticate, allowRoles(...managers), asyncRoute(async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);
  if (!contact) return res.status(404).json({ success: false, message: "Contact not found." });
  return send(res, { message: "Contact deleted." });
}));

router.get("/leads", authenticate, asyncRoute(async (req, res) => {
  const filter = { ...leadFilter(req) };
  if (req.query.status) filter.status = req.query.status;
  if (req.query.companyId) filter.companyId = req.query.companyId;
  return send(res, await paginated(Lead, filter, req.query, "companyId contactId assignedTo"));
}));
router.post("/leads", authenticate, allowRoles(...managers), asyncRoute(async (req, res) => {
  const company = await Company.findById(req.body.companyId);
  if (!company) return res.status(400).json({ success: false, message: "A valid companyId is required." });
  if (req.body.contactId && !(await Contact.exists({ _id: req.body.contactId, companyId: company._id }))) return res.status(400).json({ success: false, message: "Contact must belong to selected company." });
  if (req.body.assignedTo && !(await User.exists({ _id: req.body.assignedTo, isActive: true }))) return res.status(400).json({ success: false, message: "Assignee does not exist or is inactive." });
  const lead = await Lead.create({ ...req.body, createdBy: req.user._id, assignedBy: req.user._id });
  if (lead.assignedTo) await createNotification({ userId: lead.assignedTo, type: "lead_assigned", title: "New lead assigned", message: "You have been assigned: " + lead.title, relatedType: "lead", relatedId: lead._id });
  return send(res, { lead }, 201);
}));
router.patch("/leads/:id", authenticate, asyncRoute(async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) return res.status(404).json({ success: false, message: "Lead not found." });
  if (!["admin","sales_manager","sales_rep"].includes(req.user.role)) return res.status(403).json({ success: false, message: "Permission denied." });
  if (req.user.role === "sales_rep" && String(lead.assignedTo) !== String(req.user._id)) return res.status(403).json({ success: false, message: "You can update only assigned leads." });
  if (req.user.role === "sales_rep" && Object.keys(req.body).some((key) => !["status","notes"].includes(key))) return res.status(403).json({ success: false, message: "Sales reps can update status and notes only." });
  const allowed = ["title","contactId","assignedTo","status","source","expectedValue","notes"];
  for (const key of allowed) if (req.body[key] !== undefined) lead[key] = req.body[key];
  if (lead.status === "converted" && !lead.convertedAt) lead.convertedAt = new Date();
  await lead.save();
  return send(res, { lead });
}));

const eventPoints = { homepage_visit:5, product_page_visit:10, pricing_page_visit:20, brochure_download:15, contact_form_submit:30, repeat_visit:10, demo_request:35 };
router.post("/activities", authenticate, allowRoles(...managers), asyncRoute(async (req, res) => {
  const { eventId, companyId, eventType, visitorId = "", pagePath = "", occurredAt, metadata = {} } = req.body;
  if (!eventId || !companyId || !eventPoints[eventType]) return res.status(400).json({ success: false, message: "eventId, companyId, and supported eventType are required." });
  if (!(await Company.exists({ _id: companyId }))) return res.status(404).json({ success: false, message: "Company not found." });
  try {
    const points = eventPoints[eventType];
    const activity = await Activity.create({ eventId, companyId, eventType, visitorId, pagePath, occurredAt: occurredAt || new Date(), metadata, points });
    const company = await Company.findByIdAndUpdate(companyId, [
      { $set: { intentScore: { $min: [100, { $add: ["$intentScore", points] }] }, lastActivityAt: "$$NOW" } },
      { $set: { intentLevel: { $switch: { branches: [
        { case: { $gte: ["$intentScore",70] }, then:"high" },
        { case: { $gte: ["$intentScore",40] }, then:"medium" }
      ], default:"low" } } } }
    ], { new:true });
    return send(res, { activity, intent:{ score:company.intentScore, level:company.intentLevel } }, 201);
  } catch (error) {
    if (error?.code === 11000) return send(res, { duplicate:true, message:"Event already processed; no points added." });
    throw error;
  }
}));
router.get("/activities", authenticate, allowRoles(...privileged), asyncRoute(async (req, res) => {
  const filter = req.query.companyId ? { companyId:req.query.companyId } : {};
  return send(res, await paginated(Activity, filter, req.query, "companyId"));
}));

router.get("/campaigns", authenticate, allowRoles(...marketers), asyncRoute(async (req,res)=>send(res,await paginated(Campaign,{},req.query))));
router.post("/campaigns", authenticate, allowRoles(...marketers), asyncRoute(async (req,res)=>{
  const filters=req.body.audienceFilters||{};
  const query={status:{$ne:"archived"},intentScore:{$gte:Number(filters.minIntentScore)||0}};
  if(filters.industry)query.industry=filters.industry;
  if(filters.city)query.city=filters.city;
  if(filters.companySize)query.companySize=filters.companySize;
  const companies=await Company.find(query).select("_id");
  const campaign=await Campaign.create({...req.body,audienceCount:companies.length,createdBy:req.user._id});
  if(companies.length)await CampaignAccount.insertMany(companies.map(({_id})=>({campaignId:campaign._id,companyId:_id})),{ordered:false});
  return send(res,{campaign,audienceCount:companies.length},201);
}));
router.get("/campaigns/:id/accounts",authenticate,allowRoles(...marketers),asyncRoute(async(req,res)=>{
  const accounts=await CampaignAccount.find({campaignId:req.params.id}).populate("companyId");
  return send(res,{accounts});
}));
router.patch("/campaigns/:id",authenticate,allowRoles(...marketers),asyncRoute(async(req,res)=>{
  const campaign=await Campaign.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
  if(!campaign)return res.status(404).json({success:false,message:"Campaign not found."});
  return send(res,{campaign});
}));

router.get("/tasks",authenticate,asyncRoute(async(req,res)=>{
  const filter={...taskFilter(req)};if(req.query.status)filter.status=req.query.status;
  return send(res,await paginated(Task,filter,req.query,"assignedTo companyId leadId"));
}));
router.post("/tasks",authenticate,asyncRoute(async(req,res)=>{
  const assignedTo=req.body.assignedTo||req.user._id;
  if(req.user.role==="sales_rep"&&String(assignedTo)!==String(req.user._id))return res.status(403).json({success:false,message:"You can create tasks only for yourself."});
  if(!["admin","sales_manager"].includes(req.user.role)&&String(assignedTo)!==String(req.user._id))return res.status(403).json({success:false,message:"You cannot assign tasks to another user."});
  if(!(await User.exists({_id:assignedTo,isActive:true})))return res.status(400).json({success:false,message:"Assignee does not exist or is inactive."});
  const task=await Task.create({...req.body,assignedTo,createdBy:req.user._id});
  if(String(assignedTo)!==String(req.user._id))await createNotification({userId:assignedTo,type:"task_assigned",title:"Task assigned",message:"You have a new task: "+task.title,relatedType:"task",relatedId:task._id});
  return send(res,{task},201);
}));
router.patch("/tasks/:id",authenticate,asyncRoute(async(req,res)=>{
  const task=await Task.findById(req.params.id);if(!task)return res.status(404).json({success:false,message:"Task not found."});
  if(req.user.role==="sales_rep"&&String(task.assignedTo)!==String(req.user._id))return res.status(403).json({success:false,message:"Task is not assigned to you."});
  const allowed=req.user.role==="sales_rep"?["status"]:["title","description","status","priority","dueAt","assignedTo"];
  for(const key of allowed)if(req.body[key]!==undefined)task[key]=req.body[key];
  await task.save();return send(res,{task});
}));

router.get("/notifications",authenticate,asyncRoute(async(req,res)=>{
  const result=await paginated(Notification,{userId:req.user._id},req.query);
  const unread=await Notification.countDocuments({userId:req.user._id,readAt:null});
  return send(res,{...result,unread});
}));
router.patch("/notifications/:id/read",authenticate,asyncRoute(async(req,res)=>{
  const notification=await Notification.findOneAndUpdate({_id:req.params.id,userId:req.user._id},{readAt:new Date()},{new:true});
  if(!notification)return res.status(404).json({success:false,message:"Notification not found."});
  return send(res,{notification});
}));
router.post("/notifications/read-all",authenticate,asyncRoute(async(req,res)=>{
  const result=await Notification.updateMany({userId:req.user._id,readAt:null},{readAt:new Date()});
  return send(res,{modifiedCount:result.modifiedCount});
}));

router.get("/analytics/overview",authenticate,allowRoles(...privileged),asyncRoute(async(req,res)=>{
  const [companies,leads,highIntent,campaigns,converted,leadsByStatus,companiesByIndustry,recentLeads]=await Promise.all([
    Company.countDocuments({status:{$ne:"archived"}}),Lead.countDocuments(),Company.countDocuments({intentLevel:"high",status:{$ne:"archived"}}),
    Campaign.countDocuments(),Lead.countDocuments({status:"converted"}),
    Lead.aggregate([{$group:{_id:"$status",count:{$sum:1}}},{$sort:{_id:1}}]),
    Company.aggregate([{$match:{status:{$ne:"archived"}}},{$group:{_id:{$cond:[{$eq:["$industry",""]},"Unspecified","$industry"]},count:{$sum:1}}},{$sort:{count:-1}},{$limit:8}]),
    Lead.find().populate("companyId","name").sort({createdAt:-1}).limit(6)
  ]);
  return send(res,{kpis:{companies,leads,highIntent,campaigns,converted,conversionRate:leads?Number(((converted/leads)*100).toFixed(1)):0},leadsByStatus,companiesByIndustry,recentLeads});
}));
export default router;