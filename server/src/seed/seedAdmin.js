const connectDB = require("../config/db");
const Admin = require("../models/Admin");
const env = require("../config/env");

const seedAdmin = async () => {
  await connectDB();

  const email = process.env.SEED_ADMIN_EMAIL || "admin@sernite.local";
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!password || password.length < 8) throw new Error("Set SEED_ADMIN_PASSWORD (at least 8 characters)");

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin already exists: ${email}`);
    process.exit(0);
  }

  await Admin.create({
    name: "Sernite Admin",
    email,
    password,
    role: "superadmin",
  });

  console.log(`Seeded admin: ${email} (port config loaded: ${env.port})`);
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});