const Customer = require("../models/CustomerModel");
const Lead = require("../models/Lead");
const Task = require("../models/Task");

exports.getDashboard = async (req, res) => {
    try {
        const userId = req.user.id;

        const customers = await Customer.countDocuments({
            createdBy: userId
        });

        const leads = await Lead.countDocuments({
            createdBy: userId
        });

        const tasks = await Task.countDocuments({
            createdBy: userId
        });

        const completedTasks = await Task.countDocuments({
            createdBy: userId,
            status: "completed"
        });

        res.status(200).json({
            message: "Dashboard statistics fetched successfully",
            statistics: {
                totalCustomers: customers,
                totalLeads: leads,
                totalTasks: tasks,
                completedTasks
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};