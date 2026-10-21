const dotenv = require("dotenv");
const connectDB = require("../db/config");
const User = require("../models/UserSchema");

dotenv.config();

const requiredEnvVars = [
  "MONGO_URI",
  "ADMIN_NAME",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
];
const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);

if (missingEnvVars.length > 0) {
  console.error("Admin seed failed.");
  console.error(`Missing env vars: ${missingEnvVars.join(", ")}`);
  process.exit(1);
}

const run = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const existingAdmin = await User.findOne({ email, type: "Admin" });

  if (existingAdmin) {
    console.log("Admin already exists for this email.");
    process.exit(0);
  }

  const anyAdmin = await User.findOne({ type: "Admin" });
  if (anyAdmin) {
    console.log("An admin account already exists.");
    process.exit(0);
  }

  await User.create({
    name: process.env.ADMIN_NAME.trim(),
    email,
    password: process.env.ADMIN_PASSWORD,
    type: "Admin",
    isGranted: true,
  });

  console.log("Admin account created.");
  process.exit(0);
};

run().catch((error) => {
  console.error("Admin seed failed.", error.message);
  process.exit(1);
});
