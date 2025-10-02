import jwt from "jsonwebtoken";
const SECRET_KEY = process.env.JWT_SECRET || "your_secret_key";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers?.authorization; // ✅ thêm dấu ? để tránh undefined

  if (!authHeader) {
    return res.status(401).json({ statusCode: 401, message: "No token provided" });
  }

  const token = authHeader.split(" ")[1]; // format: "Bearer <token>"

  if (!token) {
    return res.status(401).json({ statusCode: 401, message: "No token provided" });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(403).json({ statusCode: 403, message: "Invalid token" });
    req.user = decoded;
    next();
  });
};
