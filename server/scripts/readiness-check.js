const dotenv = require("dotenv");

dotenv.config();

const requiredEnvVars = [
  "MONGO_URI",
  "JWT_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
  "CLIENT_URL",
  "RESEND_API_KEY",
];

const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);

if (missingEnvVars.length > 0) {
  console.error("Production check failed.");
  console.error(`Missing env vars: ${missingEnvVars.join(", ")}`);
  process.exit(1);
}

console.log("Production check passed.");
console.log("Required env vars are set.");
