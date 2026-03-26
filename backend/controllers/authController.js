const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const isValidEmail = (email) => {
  if (typeof email !== "string") return false;
  const e = email.trim().toLowerCase();
  // simple, practical validation (not RFC-perfect)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
};

const normalizeRole = (role) => {
  if (typeof role !== "string") return null;
  return role.trim().toLowerCase();
};

// @desc    Register user
// @route   POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, class: studentClass } = req.body;

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const cleanPassword = typeof password === "string" ? password : "";
    const requestedRole = normalizeRole(role) || "student";

    if (!cleanName || cleanName.length < 2) {
      return res
        .status(400)
        .json({ message: "Name is required (min 2 characters)." });
    }
    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({ message: "Please enter a valid email." });
    }
    if (cleanPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters." });
    }

    // Option 1: Block admin registration completely (Recommended)
    if (requestedRole === "admin") {
      return res.status(403).json({
        message:
          "Admin registration is disabled. Please contact an existing admin.",
      });
    }

    if (!["student", "teacher"].includes(requestedRole)) {
      return res.status(400).json({ message: "Invalid role." });
    }

    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "The email address is already in use." });
    }

    const hashedPassword = await bcrypt.hash(cleanPassword, 10);

    const user = new User({
      name: cleanName,
      email: cleanEmail,
      password: hashedPassword,
      role: requestedRole,
      class:
        requestedRole === "student" && typeof studentClass === "string"
          ? studentClass.trim()
          : studentClass,
    });

    await user.save();

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Registration successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        class: user.class,
        phone: user.phone,
        bio: user.bio,
        avatarUrl: user.avatarUrl,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Registration error", error: error.message });
  }
};

// @desc    Log in
// @route   POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const cleanPassword = typeof password === "string" ? password : "";

    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({ message: "Please enter a valid email." });
    }
    if (!cleanPassword) {
      return res.status(400).json({ message: "Password is required." });
    }

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(401).json({ message: "Incorrect login details" });
    }

    const isValidPassword = await bcrypt.compare(cleanPassword, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Incorrect login details" });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        points: user.points,
        class: user.class,
        phone: user.phone,
        bio: user.bio,
        avatarUrl: user.avatarUrl,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Login error" });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Data fetching error" });
  }
};
