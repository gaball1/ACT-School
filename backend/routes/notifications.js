const express = require("express");
const router = express.Router();
const {
  getUserNotifications,
  markAsRead,
  deleteNotification,
} = require("../controllers/notificationController");
const { authMiddleware } = require("../middleware/auth");

router.get("/", authMiddleware, getUserNotifications);
router.put("/:id/read", authMiddleware, markAsRead);
router.delete("/:id", authMiddleware, deleteNotification);

module.exports = router;
