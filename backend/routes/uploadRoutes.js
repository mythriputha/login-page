const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { getResume, uploadResume, deleteResume } = require("../controllers/uploadController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.get("/", getResume);
router.post("/", upload.single("resume"), uploadResume);
router.delete("/", deleteResume);

module.exports = router;
