const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

const authMiddleware = (req, res, next) => {

  console.log("Auth middleware reached");
  console.log("Authorization header present:", !!req.headers.authorization);

    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Access denied" });
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        console.log("JWT Error:", err.name, err.message);

        return res.status(401).json({
          message: "Invalid token"
        });
      }
};

module.exports = authMiddleware;