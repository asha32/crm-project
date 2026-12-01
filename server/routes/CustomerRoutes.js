const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/Auth");

const {
    addCustomer,
    getCustomers,
    updateCustomer,
    deleteCustomer
} = require("../controllers/CustomerController");

router.post("/", verifyToken, addCustomer);

router.get("/", verifyToken, getCustomers);

router.put("/:id", verifyToken, updateCustomer);

router.delete("/:id", verifyToken, deleteCustomer);

module.exports = router;