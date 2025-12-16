const express = require("express");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const router = express.Router();

router.get("/admin", auth, role("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

router.get("/user", auth, role("user"), (req, res) => {
  res.json({ message: "Welcome User" });
});

module.exports = router;
