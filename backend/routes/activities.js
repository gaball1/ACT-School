const express = require("express");
const router = express.Router();
const {
  createActivity,
  getAllActivities,
  getActivityById,
  updateActivity,
  approveActivity,
  joinActivity,
} = require("../controllers/activityController");
const { authMiddleware, checkRole } = require("../middleware/auth");

router.post(
  "/",
  authMiddleware,
  checkRole(["teacher", "admin"]),
  createActivity
);
router.get("/", authMiddleware, getAllActivities);
router.get("/:id", authMiddleware, getActivityById);
router.put("/:id", authMiddleware, updateActivity);
router.put(
  "/:id/approve",
  authMiddleware,
  checkRole(["admin"]),
  approveActivity
);
router.post("/:id/join", authMiddleware, checkRole(["student"]), joinActivity);

module.exports = router;
