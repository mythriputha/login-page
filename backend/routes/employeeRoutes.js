const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const auth = require("../middleware/authMiddleware");
const {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  uploadExcel
} = require("../controllers/employeeController");

router.get("/", auth, getEmployees);
router.post("/", auth, addEmployee);
router.put("/:id", auth, updateEmployee);
router.delete("/:id", auth, deleteEmployee);
router.post("/upload", upload.single("file"), uploadExcel);

module.exports = router;
