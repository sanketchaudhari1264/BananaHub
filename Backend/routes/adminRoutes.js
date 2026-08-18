const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
  createAdmin,
  loginAdmin,
} = require("../controllers/adminController");

const router = express.Router();

router.post("/create", createAdmin);
router.post("/login", loginAdmin);

router.get("/test", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Admin authentication working",
    admin: req.admin,
  });
});

module.exports = router;