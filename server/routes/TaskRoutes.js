const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/Auth");

const {
    addTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controllers/TaskController");

router.post("/", verifyToken, addTask);
router.get("/", verifyToken, getTasks);
router.put("/:id", verifyToken, updateTask);
router.delete("/:id", verifyToken, deleteTask);

module.exports = router;