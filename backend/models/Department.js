const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  deptName: String,
}, { timestamps: true });

module.exports = mongoose.model("Department", departmentSchema);
