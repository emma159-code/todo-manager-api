import express from "express";
import connectDB from "./config/db.js";

import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Todo Manager API is running!"
    });
});

// Authentication routes
app.use("/auth", authRoutes);

// Task routes
app.use("/tasks", taskRoutes);

// Error handling middleware
app.use(errorMiddleware);

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(5500, () => {
            console.log("Server running on port 5500");
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();