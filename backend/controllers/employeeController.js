const Employee = require("../models/Employee");
const XLSX = require("xlsx");
const fs = require("fs");

exports.getEmployees = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 15;
    const skip = (page - 1) * limit;
    const total = await Employee.countDocuments();
    const employees = await Employee.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
    res.json({ employees, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addEmployee = async (req, res) => {
  try {
    const newEmp = new Employee(req.body);
    await newEmp.save();
    res.status(201).json(newEmp);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: "Email already exists" });
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.uploadExcel = async (req, res) => {
  try {
    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);
    fs.unlinkSync(req.file.path);

    const newEmployees = [];
    for (const row of data) {
      if (!row.email) continue;
      const exists = await Employee.findOne({ email: row.email });
      if (!exists) newEmployees.push(row);
    }

    if (newEmployees.length > 0) await Employee.insertMany(newEmployees, { ordered: false });

    res.json({ message: `Upload complete. Added ${newEmployees.length} new employees.` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
