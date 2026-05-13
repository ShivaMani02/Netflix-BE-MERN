import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import { app } from "./src/app.js";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 5000;

console.log("\n🚀 Starting Netflix Backend API Server...");

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`\n======================================================`);
      console.log(`🎬 Netflix Backend API is running on port : ${PORT}`);
      console.log(`🌐 Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`======================================================\n`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed!", err);
  });
