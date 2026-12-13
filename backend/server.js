import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import routes from "./routes/transactionRoutes.js";
import router from "./routes/authRoutes.js";

const app = express();
const PORT = 5000;
dotenv.config();




// Middleware
app.use(cors());
app.use(express.json());
//routes
app.use("/api/transactions", routes);
app.use("/api/auth", router);

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SpendWise API is running"
    });
});
app.get("/", (req, res) => {
    res.send("<button>HELLO</button>"
        
    );
})

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("SpendWise backend started!");
            console.log(`Server: http://localhost:${PORT}`);
            console.log(`Health: http://localhost:${PORT}/api/health`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();