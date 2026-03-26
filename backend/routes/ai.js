const express = require("express");
const router = express.Router();

const { authMiddleware } = require("../middleware/auth");
const { chat, getHistory, clearHistory } = require("../controllers/aiController");

// @route   POST /api/ai/chat
router.post("/chat", authMiddleware, chat);
router.get("/history", authMiddleware, getHistory);
router.delete("/history", authMiddleware, clearHistory);

module.exports = router;

