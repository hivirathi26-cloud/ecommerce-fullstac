import mongoose from "mongoose";

export const DbConnect = async (url) => {
  try {
    await mongoose.connect(url);
    console.log("✅ Database connected");
  } catch (error) {
    console.log("❌ DB connection failed:", error);
    process.exit(1);
  }
};