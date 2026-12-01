const Lead = require("../models/Lead");

exports.addLead = async (req, res) => {
    try {
        const { name, email, phone, company, source, status } = req.body || {};

        if (!name || !email || !phone) {
            return res.status(400).json({
                message: "Name, email and phone are required"
            });
        }

        const lead = await Lead.create({
            name,
            email,
            phone,
            company,
            source,
            status: status || "new",
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Lead added successfully",
            lead
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getLeads = async (req, res) => {
    try {
        const leads = await Lead.find({ createdBy: req.user.id });
        res.status(200).json(leads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateLead = async (req, res) => {
    try {
        const lead = await Lead.findOneAndUpdate(
            { _id: req.params.id, createdBy: req.user.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.status(200).json({
            message: "Lead updated successfully",
            lead
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.status(200).json({
            message: "Lead deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};