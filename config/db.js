const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB successfully.");
  } catch (err) {
    console.error("Database connection error:", err);
    // Optional: Exit the application if the DB connection fails
    process.exit(1);
  }
}

module.exports = connectDB;
