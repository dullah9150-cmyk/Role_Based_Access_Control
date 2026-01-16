import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/connectDB.js"
import employeeRoutes from "./src/routes/employeeRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB(); 

    
    app.use("/api/auth", employeeRoutes);
    app.use("/api/users",userRoutes);

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};

startServer();
