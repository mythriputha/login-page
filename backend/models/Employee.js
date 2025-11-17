const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: { type: String, unique: true, required: true },
  department: String,
  file: String,
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);
