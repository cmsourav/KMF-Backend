const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");

const {
  signup,
  login,
  refreshTokenController,
  logoutController
} = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.post("/refresh-token", refreshTokenController);
router.post("/logout", logoutController);

router.get("/me", authMiddleware, (req, res) => {
  res.status(200).json({ message: "Token valid", userId: req.userId });
});

module.exports = router;
