const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
dotenv.config({ path: "./config/.env" });
const connectDB = require("./config/db");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Set EJS as view engine
app.set("view engine", "ejs");

// middleware & static files
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
// app.use(express.json());
app.use(morgan("dev"));

// Home route
app.get("/", (req, res) => {
  res.redirect("/blogs");
});

// Blog routes
app.use("/blogs", blogRoutes);

// About route
app.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

// 404 route
app.use((req, res) => {
  res.status(404).render("404", { title: "404" });
});

// START SERVER
const PORT = process.env.PORT || 5010;

const HOST = process.env.HOST || "127.0.0.1";

app.listen(PORT, HOST, (error) => {
  if (error) {
    console.log("App error: ", error);
  }
  console.log(`Server is running on port http://localhost:${PORT}`);
});
