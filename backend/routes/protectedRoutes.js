const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// Route accessible to any logged-in user
router.get("/user-dashboard", verifyToken, (req, res) => {
  res.json({
    message: `Hello ${req.user.role}, welcome to your dashboard!`,
    user: req.user,
  });
});

// Route accessible only to admins
router.get("/admin-dashboard", verifyToken, isAdmin, (req, res) => {
  res.json({
    message: "Welcome Admin! You have access to admin resources.",
  });
});

module.exports = router;
