// middleware/auth.js
const jwt = require("jsonwebtoken");

/** Verify JWT and attach userId / userRole */
const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "Not authorized. Please sign in." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token." });
  }
};

/** Require one of the given roles */
const checkRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.userRole)) {
      return res
        .status(403)
        .json({ message: "You do not have permission to access this resource." });
    }
    next();
  };
};

module.exports = { authMiddleware, checkRole };
