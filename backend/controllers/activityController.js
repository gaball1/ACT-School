const Activity = require("../models/Activity");
const User = require("../models/User");
const Notification = require("../models/Notification");

// @desc    Create activity
// @route   POST /api/activities
exports.createActivity = async (req, res) => {
  try {
    const { title, description, date, location, maxParticipants, points } =
      req.body;

    const activity = new Activity({
      title,
      description,
      date,
      location,
      maxParticipants,
      points: points || 10,
      createdBy: req.userId,
      status: req.userRole === "admin" ? "approved" : "pending",
    });

    await activity.save();

    if (req.userRole === "teacher") {
      const admins = await User.find({ role: "admin" });
      for (const admin of admins) {
        const notification = new Notification({
          user: admin._id,
          title: "New activity pending approval",
          message: `A new activity has been created: ${title}`,
          type: "activity",
        });
        await notification.save();
      }
    }

    res
      .status(201)
      .json({ message: "The activity was successfully created", activity });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating activity", error: error.message });
  }
};

// @desc    List activities (role-scoped)
// @route   GET /api/activities
exports.getAllActivities = async (req, res) => {
  try {
    let activities = [];

    if (req.userRole === "student") {
      activities = await Activity.find({ status: "approved" }).populate(
        "createdBy",
        "name"
      );
    } else {
      // Admins and teachers can browse all activities.
      activities = await Activity.find().populate("createdBy", "name");
    }

    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: "Error fetching activities" });
  }
};

// @desc    Get activity by id
// @route   GET /api/activities/:id
exports.getActivityById = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .populate("createdBy", "name")
      .populate("participants.student", "name class");

    if (!activity) {
      return res.status(404).json({ message: "The activity is not found" });
    }

    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: "Error fetching activity" });
  }
};

// @desc    Update activity
// @route   PUT /api/activities/:id
exports.updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: "The activity is not found" });
    }

    if (
      req.userRole !== "admin" &&
      activity.createdBy.toString() !== req.userId
    ) {
      return res.status(403).json({
        message: "You do not have permission to modify this activity.",
      });
    }

    const { title, description, date, location, maxParticipants, points } =
      req.body;

    activity.title = title || activity.title;
    activity.description = description || activity.description;
    activity.date = date || activity.date;
    activity.location = location || activity.location;
    activity.maxParticipants = maxParticipants || activity.maxParticipants;
    activity.points = points || activity.points;

    if (req.userRole === "teacher") {
      activity.status = "pending";
    }

    await activity.save();

    res.json({ message: "Updated successfully", activity });
  } catch (error) {
    res.status(500).json({ message: "Update error" });
  }
};

// @desc    Approve or reject activity
// @route   PUT /api/activities/:id/approve
exports.approveActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: "The activity is not found" });
    }

    const requestedStatus = req.body.status || "approved";
    if (!["approved", "rejected"].includes(requestedStatus)) {
      return res.status(400).json({
        message: "Status must be either approved or rejected.",
      });
    }

    activity.status = requestedStatus;
    await activity.save();

    const notification = new Notification({
      user: activity.createdBy,
      title:
        activity.status === "approved"
          ? "Activity approved"
          : "Activity rejected",
      message: `Activity: ${activity.title}`,
      type: "activity",
    });
    await notification.save();

    res.json({
      message:
        activity.status === "approved"
          ? "Activity approved."
          : "Activity rejected.",
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating activity status" });
  }
};

// @desc    Student joins activity
// @route   POST /api/activities/:id/join
exports.joinActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: "The activity is not found" });
    }

    if (activity.status !== "approved") {
      return res
        .status(400)
        .json({ message: "Activity not available for joining" });
    }

    const alreadyJoined = activity.participants.find(
      (p) => p.student.toString() === req.userId
    );

    if (alreadyJoined) {
      return res
        .status(400)
        .json({ message: "You are already a member of this activity." });
    }

    if (activity.participants.length >= activity.maxParticipants) {
      return res.status(400).json({ message: "The activity is fully booked" });
    }

    activity.participants.push({ student: req.userId, attended: false });
    await activity.save();

    res.json({ message: "Joining the activity was successful" });
  } catch (error) {
    res.status(500).json({ message: "Error joining activity" });
  }
};
