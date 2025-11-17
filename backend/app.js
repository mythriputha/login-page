const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./db");
require("./sql");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const userinfoRoutes = require("./routes/userinfoRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const authRoutes = require("./routes/authRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

app.use("/api/userinfo", userinfoRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api", authRoutes);
app.use("/api/resumes", uploadRoutes);

connectDB();
app.get("/", (req, res) => res.send("Server is running"));
module.exports = app;
