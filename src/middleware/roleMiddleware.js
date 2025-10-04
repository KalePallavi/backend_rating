const permit = (...allowedRoles) => {
  return (req, res, next) => {
    const user = req.user; // set by authenticate middleware

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ message: "Forbidden - You don’t have permission" });
    }

    next();
  };
};

// ✅ Correct CommonJS export
module.exports = permit;

