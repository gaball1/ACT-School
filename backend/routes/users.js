const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUsersByRole,
  getUserById,
  getMyProfile,
  updateMyProfile,
  updateMyAvatar,
  updateUser,
  createAdminUser,
  deleteUser,
} = require("../controllers/userController");
const { authMiddleware, checkRole } = require("../middleware/auth");
const { uploadAvatar } = require("../middleware/upload");

router.get("/me", authMiddleware, getMyProfile);
router.put("/me", authMiddleware, updateMyProfile);
router.put(
  "/me/avatar",
  authMiddleware,
  uploadAvatar.single("avatar"),
  updateMyAvatar
);
router.post(
  "/admin",
  authMiddleware,
  checkRole(["admin"]),
  createAdminUser
);
router.get("/all", authMiddleware, checkRole(["admin"]), getAllUsers);
router.get("/role/:role", authMiddleware, checkRole(["admin"]), getUsersByRole);
router.get("/:id", authMiddleware, getUserById);
router.put("/:id", authMiddleware, checkRole(["admin"]), updateUser);
router.delete("/:id", authMiddleware, checkRole(["admin"]), deleteUser);

module.exports = router;
