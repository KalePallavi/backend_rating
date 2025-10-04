// const permit = (...allowedRoles) => {
//   return (req, res, next) => {
//     try {
//       if (!req.user) {
//         return res.status(403).json({ message: "User not authenticated" });
//       }

//       if (!allowedRoles.includes(req.user.role)) {
//         return res.status(403).json({ message: "Access denied" });
//       }

//       next();
//     } catch (err) {
//       console.error("Role check error:", err);
//       return res.status(500).json({ message: "Server error in role middleware" });
//     }
//   };
// };

// export default permit;
// middleware/roleMiddleware.js
// middleware/roleMiddleware.js
// middleware/roleMiddleware.js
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

