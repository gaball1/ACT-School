require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/User");

async function main() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;

  if (!MONGO_URI) {
    throw new Error("Missing MONGO_URI in environment.");
  }
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error(
      "Missing ADMIN_EMAIL or ADMIN_PASSWORD in environment (for seeding)."
    );
  }

  const email = String(ADMIN_EMAIL).trim().toLowerCase();
  const name = String(ADMIN_NAME || "Admin").trim();
  const password = String(ADMIN_PASSWORD);

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters.");
  }

  await mongoose.connect(MONGO_URI);

  const exists = await User.findOne({ email });
  if (exists) {
    console.log("Admin already exists:", email);
    await mongoose.disconnect();
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    password: hashed,
    role: "admin",
  });

  console.log("Seeded admin:", email);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err.message || err);
  process.exitCode = 1;
});

