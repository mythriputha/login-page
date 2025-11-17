const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  getDepartments,
  addDepartment,
  deleteDepartment
} = require("../controllers/departmentController");

router.get("/", auth, getDepartments);
router.post("/", auth, addDepartment);
router.delete("/:id", auth, deleteDepartment);

module.exports = router;
