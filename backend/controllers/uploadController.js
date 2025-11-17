const db = require("../sql");
const fs = require("fs");
const path = require("path");

exports.uploadResume = (req, res) => {
  console.log("📂 Uploaded file:", req.file); // Must print on upload
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  const { filename, originalname, mimetype, size } = req.file;
  const userinfo_id = 1; // static for now

  db.query(
    "INSERT INTO resumes (userinfo_id, filename, originalname, mimetype, size) VALUES (?,?,?,?,?)",
    [userinfo_id, filename, originalname, mimetype, size],
    (err) => {
      if (err) {
        console.error("❌ MySQL Error:", err);
        return res.status(500).json({ message: "Database insert failed" });
      }
      res.json({ message: "Resume uploaded successfully!" });
    }
  );
};

exports.getResume = (req, res) => {
  db.query("SELECT * FROM resumes ORDER BY id DESC LIMIT 1", (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results[0] || null);
  });
};

exports.deleteResume = (req, res) => {
  const userinfo_id = 1;
  db.query("SELECT * FROM resumes WHERE userinfo_id = ?", [userinfo_id], (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    const resume = results[0];
    if (!resume) return res.status(404).json({ message: "No resume found" });

    const filePath = path.join(__dirname, "..", "uploads", resume.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    db.query("DELETE FROM resumes WHERE userinfo_id = ?", [userinfo_id], (err2) => {
      if (err2) return res.status(500).json({ message: err2.message });
      res.json({ message: "Resume deleted successfully!" });
    });
  });
};
