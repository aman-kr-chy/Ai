import { env } from "../src/config/env.js";
import { connectDatabase, disconnectDatabase } from "../src/config/db.js";
import User from "../src/models/User.js";

async function run() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12) throw new Error("Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD (12+ characters) in backend/.env.");
  await connectDatabase();
  const existing = await User.findOne({ email:ADMIN_EMAIL.toLowerCase() });
  if(existing)console.info("Admin already exists; no changes made.");
  else { const admin=await User.create({name:ADMIN_NAME,email:ADMIN_EMAIL,password:ADMIN_PASSWORD,role:"admin"});console.info("Admin created:",admin.email); }
  await disconnectDatabase();
}
run().catch(async(error)=>{console.error(error.message);await disconnectDatabase().catch(()=>{});process.exit(1);});