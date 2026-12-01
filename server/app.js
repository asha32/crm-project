
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const leadRoutes = require("./routes/LeadRoutes");
const taskRoutes = require("./routes/TaskRoutes");
const dashboardRoutes = require("./routes/DashboardRoutes");

const connectDB = require("./config/db");

const userRoutes = require("./routes/UserRoutes");
const customerRoutes = require("./routes/CustomerRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/leads", leadRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "CRM Backend is running!"
    });
});

app.use("/api/users", userRoutes);
app.use("/api/customers", customerRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
