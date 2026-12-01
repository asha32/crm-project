
const Customer = require("../models/CustomerModel");

// ADD CUSTOMER
exports.addCustomer = async (req, res) => {
    try {
        const { name, email, phone, company, address } = req.body;

        if (!name || !email || !phone || !company) {
            return res.status(400).json({
                message: "Name, email, phone and company are required"
            });
        }

        const customer = await Customer.create({
            name,
            email,
            phone,
            company,
            address,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Customer added successfully",
            customer
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL CUSTOMERS
exports.getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(customers);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// UPDATE CUSTOMER
exports.updateCustomer = async (req, res) => {
    try {
        const { name, email, phone, company, address } = req.body;

        const customer = await Customer.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id
            },
            { name, email, phone, company, address },
            { new: true, runValidators: true }
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer updated successfully",
            customer
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// DELETE CUSTOMER
exports.deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
