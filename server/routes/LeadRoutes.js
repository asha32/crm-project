const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/Auth");

const {
    addLead,
    getLeads,
    updateLead,
    deleteLead
} = require("../controllers/LeadController");

router.post("/", verifyToken, addLead);
router.get("/", verifyToken, getLeads);
router.put("/:id", verifyToken, updateLead);
router.delete("/:id", verifyToken, deleteLead);

module.exports = router;