const express = require("express");
const router = express.Router();
const {
  recordAttendance,
  getActivityAttendance,
  getStudentAttendance,
} = require("../controllers/attendanceController");
const { authMiddleware, checkRole } = require("../middleware/auth");

router.post(
  "/",
  authMiddleware,
  checkRole(["teacher", "admin"]),
  recordAttendance
);
router.get("/activity/:activityId", authMiddleware, getActivityAttendance);
router.get("/student/:studentId", authMiddleware, getStudentAttendance);

module.exports = router;
