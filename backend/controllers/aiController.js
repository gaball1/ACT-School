let GoogleGenerativeAI = null;
let geminiImportError = null;

try {
  // Optional dependency: backend should still run without it.
  // Install with: npm install @google/generative-ai
  // eslint-disable-next-line global-require
  ({ GoogleGenerativeAI } = require("@google/generative-ai"));
} catch (err) {
  geminiImportError = err;
}

const Activity = require("../models/Activity");
const User = require("../models/User");
const AiChatSession = require("../models/AiChatSession");

const genAI =
  process.env.GEMINI_API_KEY && GoogleGenerativeAI
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

const normalizeModelName = (name) => {
  if (!name || typeof name !== "string") return null;
  return name.startsWith("models/") ? name.replace(/^models\//, "") : name;
};

const MODEL_CANDIDATES = [
  process.env.GEMINI_MODEL,
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-2.0-flash-lite",
]
  .map(normalizeModelName)
  .filter(Boolean);

const AI_TIMEOUT_MS = Number.parseInt(process.env.GEMINI_TIMEOUT_MS || "20000", 10);
const AI_RETRY_COUNT = Math.max(
  1,
  Number.parseInt(process.env.GEMINI_RETRY_COUNT || "2", 10)
);

const withTimeout = (promise, timeoutMs, errorMessage) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(errorMessage)), timeoutMs)
    ),
  ]);

const generateTextWithFallback = async (prompt) => {
  let lastError = null;
  const tried = [];
  for (const modelName of MODEL_CANDIDATES) {
    for (let attempt = 1; attempt <= AI_RETRY_COUNT; attempt += 1) {
      try {
        tried.push(`${modelName}#${attempt}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await withTimeout(
          model.generateContent(prompt),
          AI_TIMEOUT_MS,
          `Gemini request timed out after ${AI_TIMEOUT_MS}ms`
        );
        const text = result?.response?.text?.() ?? "";
        if (text) {
          return text;
        }
      } catch (err) {
        lastError = err;
      }
    }
  }
  const reason =
    lastError?.message || "No compatible Gemini model was available.";
  throw new Error(`Tried models: ${tried.join(", ")}. ${reason}`);
};

const stripCodeFences = (text) => {
  if (typeof text !== "string") return "";
  return text
    .replace(/^```(json)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();
};

const safeJsonParse = (text) => {
  const cleaned = stripCodeFences(text);
  try {
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
};

const toISODateString = (value) => {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
};

const loadSessionMessages = async ({ userId, role, sessionId }) => {
  const session = await AiChatSession.findOne({
    user: userId,
    role,
    sessionId,
  }).lean();
  return Array.isArray(session?.messages) ? session.messages.slice(-10) : [];
};

const appendSessionMessages = async ({ userId, role, sessionId, messages }) => {
  if (!Array.isArray(messages) || !messages.length) return;
  await AiChatSession.findOneAndUpdate(
    { user: userId, role, sessionId },
    {
      $setOnInsert: { user: userId, role, sessionId },
      $push: { messages: { $each: messages } },
    },
    { upsert: true, returnDocument: "after" }
  );
};

// @desc    Role-based AI chat (student recommendations / teacher activity ideas)
// @route   POST /api/ai/chat
exports.chat = async (req, res) => {
  try {
    if (!GoogleGenerativeAI) {
      return res.status(500).json({
        message:
          "AI is not installed. Run: npm install @google/generative-ai (backend).",
        error: geminiImportError?.message || "Missing dependency",
      });
    }
    if (!genAI) {
      return res.status(500).json({
        message:
          "AI is not configured. Please set GEMINI_API_KEY in backend/.env",
      });
    }

    const userMessage =
      typeof req.body?.message === "string" ? req.body.message : null;
    const sessionId =
      typeof req.body?.sessionId === "string" && req.body.sessionId.trim()
        ? req.body.sessionId.trim()
        : "default";
    const history = Array.isArray(req.body?.messages)
      ? req.body.messages.filter((m) => m?.content && m?.role)
      : [];

    const message =
      userMessage || (history.length ? history[history.length - 1].content : "");

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ message: "Message is required." });
    }

    const user = await User.findById(req.userId).lean();
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const role = req.userRole;
    const persisted = await loadSessionMessages({
      userId: req.userId,
      role,
      sessionId,
    });
    const combinedHistory = (history.length ? history : persisted).slice(-10);
    const lastTurns = combinedHistory.map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content),
    }));

    if (role === "student") {
      const approved = await Activity.find({ status: "approved" })
        .sort({ date: 1 })
        .limit(25)
        .lean();

      const joinedIds = new Set(
        approved
          .filter((a) => Array.isArray(a.participants))
          .flatMap((a) =>
            a.participants
              .filter((p) => String(p.student) === String(req.userId))
              .map(() => a._id)
          )
          .map((id) => String(id))
      );

      const candidates = approved.map((a) => ({
        id: String(a._id),
        title: a.title,
        description: a.description,
        location: a.location,
        date: a.date,
        points: a.points,
        maxParticipants: a.maxParticipants,
      }));

      const prompt = `
You are an AI assistant for a school activity management system.
Help the student choose suitable activities to join.
Only recommend activities that are already approved (status: approved).

Student profile:
- name: ${user.name}
- class: ${user.class || "N/A"}
- points: ${user.points ?? 0}

Activity candidates (approved only):
${JSON.stringify(candidates, null, 2)}

Conversation (most recent last):
${JSON.stringify(lastTurns, null, 2)}

Student latest message:
${message}

Return ONLY valid JSON with this exact schema:
{
  "replyText": "string (1-5 sentences, no markdown)",
  "recommendedActivities": [
    {
      "id": "string (must match one of the candidate ids)",
      "matchScore": 0-100,
      "reason": "string"
    }
  ]
}

Rules:
- recommendedActivities length must be 0 to 5.
- NEVER invent activity ids.
- Prefer activities that match the student's class if the activity description/title mentions it; otherwise prefer generally positive/appropriate activities.
      `.trim();

      const text = await generateTextWithFallback(prompt);
      const parsed = safeJsonParse(text);

      if (!parsed || typeof parsed !== "object") {
        return res.json({
          replyText:
            "I couldn’t generate structured recommendations right now. Please try again.",
          recommendedActivities: [],
        });
      }

      const byId = new Map(approved.map((a) => [String(a._id), a]));
      const recommendedActivities = Array.isArray(parsed.recommendedActivities)
        ? parsed.recommendedActivities
        : [];

      // Server-side safety filters.
      const cleaned = recommendedActivities
        .map((r) => {
          const activity = byId.get(String(r.id));
          if (!activity) return null;
          if (joinedIds.has(String(activity._id))) return null;
          return {
            _id: String(activity._id),
            title: activity.title,
            description: activity.description,
            location: activity.location,
            date: activity.date,
            points: activity.points,
            maxParticipants: activity.maxParticipants,
            matchScore: Number.isFinite(r.matchScore) ? r.matchScore : null,
            reason: typeof r.reason === "string" ? r.reason : "",
          };
        })
        .filter(Boolean)
        .slice(0, 5);

      const responsePayload = {
        replyText:
          typeof parsed.replyText === "string" ? parsed.replyText : "",
        recommendedActivities: cleaned,
      };
      await appendSessionMessages({
        userId: req.userId,
        role,
        sessionId,
        messages: [
          { role: "user", content: message.trim() },
          { role: "assistant", content: responsePayload.replyText || "" },
        ],
      });
      return res.json(responsePayload);
    }

    if (role === "teacher" || role === "admin") {
      const teacher = user;
      const teacherClass = teacher.class || "N/A";

      const myUpcomingOrPending = await Activity.find({
        createdBy: req.userId,
      })
        .sort({ date: 1 })
        .limit(15)
        .lean();

      const prompt = `
You are an AI assistant for teachers in a school activity management system.
Your job is to suggest new activity ideas that the teacher can create in the app.

Teacher profile:
- name: ${teacher.name}
- class (if applicable): ${teacherClass}

Teacher’s recent activities (for inspiration):
${JSON.stringify(
  myUpcomingOrPending.map((a) => ({
    id: String(a._id),
    title: a.title,
    description: a.description,
    date: a.date,
    location: a.location,
    maxParticipants: a.maxParticipants,
    points: a.points,
    status: a.status,
  })),
  null,
  2
)}

Conversation (most recent last):
${JSON.stringify(lastTurns, null, 2)}

Teacher latest message:
${message}

Return ONLY valid JSON with this exact schema:
{
  "replyText": "string (1-5 sentences, no markdown)",
  "activityTemplates": [
    {
      "title": "string",
      "description": "string",
      "dateISO": "string (ISO 8601 date-time)",
      "location": "string",
      "maxParticipants": "number or null",
      "points": "number (integer)"
    }
  ],
  "questionsToClarify": ["string"]
}

Rules:
- activityTemplates length must be 1 to 5.
- dateISO must be within the next 14-30 days.
- points should be an integer between 1 and 50.
- If the teacher is asking for a specific student class/grade and it’s not provided,
  use the teacher's class if available; otherwise ask it in questionsToClarify.
- Make the description clearly indicate the target class/grade when possible.
      `.trim();

      const text = await generateTextWithFallback(prompt);
      const parsed = safeJsonParse(text);

      if (!parsed || typeof parsed !== "object") {
        return res.json({
          replyText:
            "I couldn’t generate activity templates right now. Please try again.",
          activityTemplates: [],
          questionsToClarify: [],
        });
      }

      const templates = Array.isArray(parsed.activityTemplates)
        ? parsed.activityTemplates
        : [];

      const cleaned = templates
        .slice(0, 5)
        .map((t) => {
          const dateISO = toISODateString(t.dateISO);
          const points = Number.parseInt(t.points, 10);
          const maxParticipants =
            t.maxParticipants === null || t.maxParticipants === undefined
              ? null
              : Number.parseInt(t.maxParticipants, 10);

          if (!dateISO || !Number.isFinite(points)) return null;

          return {
            title: typeof t.title === "string" ? t.title : "",
            description:
              typeof t.description === "string" ? t.description : "",
            date: dateISO,
            location: typeof t.location === "string" ? t.location : "",
            maxParticipants: Number.isFinite(maxParticipants)
              ? maxParticipants
              : null,
            points: points,
          };
        })
        .filter(Boolean);

      const responsePayload = {
        replyText:
          typeof parsed.replyText === "string" ? parsed.replyText : "",
        activityTemplates: cleaned,
        questionsToClarify: Array.isArray(parsed.questionsToClarify)
          ? parsed.questionsToClarify.slice(0, 3)
          : [],
      };
      await appendSessionMessages({
        userId: req.userId,
        role,
        sessionId,
        messages: [
          { role: "user", content: message.trim() },
          { role: "assistant", content: responsePayload.replyText || "" },
        ],
      });
      return res.json(responsePayload);
    }

    return res.status(403).json({
      message: "Role not supported for AI chat.",
      supportedRoles: ["student", "teacher", "admin"],
    });
  } catch (error) {
    return res.status(500).json({
      message: "AI chat failed",
      error: error?.message || "Unknown error",
    });
  }
};

// @desc    Get AI chat history for current user
// @route   GET /api/ai/history
exports.getHistory = async (req, res) => {
  try {
    const sessionId =
      typeof req.query?.sessionId === "string" && req.query.sessionId.trim()
        ? req.query.sessionId.trim()
        : "default";
    const role = req.userRole;
    const session = await AiChatSession.findOne({
      user: req.userId,
      role,
      sessionId,
    }).lean();
    return res.json({
      sessionId,
      messages: Array.isArray(session?.messages) ? session.messages : [],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch chat history",
      error: error?.message || "Unknown error",
    });
  }
};

// @desc    Clear AI chat history for current user
// @route   DELETE /api/ai/history
exports.clearHistory = async (req, res) => {
  try {
    const sessionId =
      typeof req.query?.sessionId === "string" && req.query.sessionId.trim()
        ? req.query.sessionId.trim()
        : "default";
    await AiChatSession.findOneAndUpdate(
      { user: req.userId, role: req.userRole, sessionId },
      { $set: { messages: [] } },
      { upsert: true, returnDocument: "after" }
    );
    return res.json({ message: "Chat history cleared", sessionId });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to clear chat history",
      error: error?.message || "Unknown error",
    });
  }
};

