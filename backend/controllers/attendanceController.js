const Attendance = require("../models/Attendance");
const Activity = require("../models/Activity");
const User = require("../models/User");

// @desc    Record attendance
// @route   POST /api/attendance
exports.recordAttendance = async (req, res) => {
  try {
    const { activityId, studentId, status } = req.body;

    const activity = await Activity.findById(activityId);
    if (!activity) {
      return res.status(404).json({ message: "The activity is not found" });
    }

    if (
      req.userRole !== "admin" &&
      activity.createdBy.toString() !== req.userId
    ) {
      return res.status(403).json({
        message:
          "You do not have permission to register attendance for this activity.",
      });
    }

    const participant = activity.participants.find(
      (p) => p.student.toString() === studentId
    );

    if (!participant) {
      return res.status(400).json({
        message: "The student is not participating in this activity.",
      });
    }

    const attendance = new Attendance({
      activity: activityId,
      student: studentId,
      status: status || "present",
      checkedBy: req.userId,
    });

    await attendance.save();

    participant.attended = true;
    await activity.save();

    if (status !== "absent") {
      const student = await User.findById(studentId);
      student.points += activity.points;
      await student.save();
    }

    res.status(201).json({ message: "Attendance was successfully recorded" });
  } catch (error) {
    res.status(500).json({ message: "Attendance recording error" });
  }
};

// @desc    List attendance for an activity
// @route   GET /api/attendance/activity/:activityId
exports.getActivityAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      activity: req.params.activityId,
    })
      .populate("student", "name class")
      .populate("checkedBy", "name");

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: "Error in bringing in attendees" });
  }
};

// @desc    List attendance for a student
// @route   GET /api/attendance/student/:studentId
exports.getStudentAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      student: req.params.studentId,
    }).populate("activity", "title date points");

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: "Error in bringing in attendees" });
  }
};
