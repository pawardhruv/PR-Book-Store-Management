import mongoose from "mongoose";
import env from "./envConfig.js"; 

const connectDB = async () => {
    try {
        await mongoose.connect(env.MONGODB_URL);
        console.log("[SUCCESS] MongoDB connection established");
        
    } catch (err) {
        console.log("Database connection failed:", err.message);
    }
};

export default connectDB;