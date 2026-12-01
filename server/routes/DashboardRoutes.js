const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/Auth");
const { getDashboard } = require("../controllers/DashboardController");

router.get("/", verifyToken, getDashboard);

module.exports = router;