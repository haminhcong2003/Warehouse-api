// middlewares/roleMiddleware.js
export const authorizeRole = (allowedRoles) => {
  return (req, res, next) => {
    const user = req.user; // req.user được gán từ authenticateToken
    if (!user) return res.status(401).json({ statusCode: 401, message: "Unauthorized" });

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ statusCode: 403, message: "Forbidden: Access denied" });
    }
    next();
  };
};
