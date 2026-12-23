const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/jwt");

const auth = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "No Token",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No Token",
      });
    }

    // IMPORTANT:
    // Use the same secret that was used when creating the token.
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      console.warn("Authentication Error: jwt expired");
      return res.status(401).json({
        success: false,
        code: "TOKEN_EXPIRED",
        message: "Session expired. Please log in again.",
      });
    }

    if (error.name !== "JsonWebTokenError") {
      console.warn("Authentication Error:", error.message);
    }

    return res.status(401).json({
      success: false,
      code: "TOKEN_INVALID",
      message: "Invalid Token",
    });
  }
};

module.exports = auth;