import mongoose from "mongoose";

// This function ensures variables are loaded before connecting
export const connectDB = async () => {
    const uri = process.env.MongoDB_URL;
    
    if (!uri) {
        console.error("❌ MongoDB_URI is undefined. Check your .env file!");
        return;
    }

    try {
        await mongoose.connect(uri);
        console.log("✅ Connection successfully");
    } catch (err) {
        console.error("❌ Connection error:", err.message);
    }
};
export default connectDB;