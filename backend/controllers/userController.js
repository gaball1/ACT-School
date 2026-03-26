const User = require("../models/User");
const bcrypt = require("bcryptjs");

const isValidEmail = (email) => {
  if (typeof email !== "string") return false;
  const e = email.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
};

// @desc    List all users (admin)
// @route   GET /api/users/all
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

// @desc    List users by role
// @route   GET /api/users/role/:role
exports.getUsersByRole = async (req, res) => {
  try {
    const users = await User.find({ role: req.params.role }).select(
      "-password"
    );
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

// @desc    Get user by id
// @route   GET /api/users/:id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
};

// @desc    Get current user profile
// @route   GET /api/users/me
exports.getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching profile" });
  }
};

// @desc    Update current user profile
// @route   PUT /api/users/me
exports.updateMyProfile = async (req, res) => {
  try {
    const { name, class: studentClass, phone, bio } = req.body;
    const updates = {};

    if (typeof name === "string") updates.name = name.trim();
    if (typeof studentClass === "string") updates.class = studentClass.trim();
    if (typeof phone === "string") updates.phone = phone.trim();
    if (typeof bio === "string") updates.bio = bio.trim();

    const user = await User.findByIdAndUpdate(req.userId, updates, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password");

    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Profile update error" });
  }
};

// @desc    Update current user avatar
// @route   PUT /api/users/me/avatar
exports.updateMyAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload an avatar image." });
    }

    const avatarUrl = `${req.protocol}://${req.get("host")}/uploads/avatars/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { avatarUrl },
      { returnDocument: "after", runValidators: true }
    ).select("-password");

    res.json({ message: "Avatar updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Avatar update error" });
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
exports.updateUser = async (req, res) => {
  try {
    const { name, role, class: studentClass } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, role, class: studentClass },
      { returnDocument: "after" }
    ).select("-password");

    res.json({ message: "Updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Update error" });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Deletion error" });
  }
};

// @desc    Create admin user (admin only)
// @route   POST /api/users/admin
exports.createAdminUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const cleanPassword = typeof password === "string" ? password : "";

    if (!cleanName || cleanName.length < 2) {
      return res
        .status(400)
        .json({ message: "Name is required (min 2 characters)." });
    }
    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({ message: "Please enter a valid email." });
    }
    if (cleanPassword.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters." });
    }

    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "The email address is already in use." });
    }

    const hashedPassword = await bcrypt.hash(cleanPassword, 10);
    const user = await User.create({
      name: cleanName,
      email: cleanEmail,
      password: hashedPassword,
      role: "admin",
    });

    return res.status(201).json({
      message: "Admin created successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error creating admin", error: error.message });
  }
};
