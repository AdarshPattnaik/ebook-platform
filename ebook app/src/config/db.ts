import mongoose from "mongoose";
import { config } from "./config";

const connectDB = async () => {
  try {
    // DB connection successful
    mongoose.connection.on("connected", () => {
      console.log("Connected to the database successfully");
    });

    // DB connection error handling
    mongoose.connection.on("error", (error) => {
      console.error("Database connection error:", error);
    });
    await mongoose.connect(config.databaseUrl as string, {
      dbName: "ebook-app",
    });
  } catch (error) {
    console.error("Failed to connect to the database:", error);
    process.exit(1); // Exit the process with an error code
  }
};

export default connectDB;
