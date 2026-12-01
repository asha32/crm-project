const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getUsers,
    getUserById,
    getProfile
} = require("../controllers/UserController");

const { verifyToken } = require("../middleware/Auth");

router.post("/register", register);
router.post("/login", login);

router.get("/", verifyToken, getUsers);
router.get("/profile", verifyToken, getProfile);
router.get("/:id", verifyToken, getUserById);

module.exports = router;