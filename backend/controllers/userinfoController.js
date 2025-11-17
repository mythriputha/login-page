const db = require("../sql");

exports.createUserInfo = (req, res) => {
  console.log("createUserInfo body:", req.body);
  const {
    name, email, phone, gender, dob,
    address, city, state, country, pincode
  } = req.body;

  const sql = `INSERT INTO userinfo
    (name,email,phone,gender,dob,address,city,state,country,pincode)
    VALUES (?,?,?,?,?,?,?,?,?,?)`;

  db.query(sql, [
    name||null,email||null,phone||null,gender||null,
    dob ? formatDateForMysql(dob) : null,
    address||null,city||null,state||null,country||null,pincode||null
  ], (err, result) => {
    if (err) {
      console.error("MySQL Error:", err.sqlMessage || err);
      return res.status(500).json({ error: err.sqlMessage || String(err) });
    }
    res.status(201).json({ message: "saved", id: result.insertId });
  });
};

function formatDateForMysql(dateStr){
  if(!dateStr) return null;
  if(/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)){
    const [d,m,y]=dateStr.split("/");
    return `${y}-${m}-${d}`;
  }
  return dateStr;
}

exports.getAllUserInfo = (req, res) => {
  db.query("SELECT * FROM userinfo", (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage || String(err) });
    res.json(results);
  });
};

exports.updateUserField = (req, res) => {
  const { id } = req.params;
  const data = req.body;

  const allowed = ["name","email","phone","gender","dob","address","city","state","country","pincode"];
  const fields = Object.keys(data).filter((key) => allowed.includes(key));

  if (!fields.length) {
    return res.status(400).json({ error: "No valid fields provided" });
  }

  const updates = fields.map((key) => `${key} = ?`).join(", ");
  const values = fields.map((key) =>
    key === "dob" ? (data[key] ? formatDateForMysql(data[key]) : null) : data[key]
  );

  const sql = `UPDATE userinfo SET ${updates} WHERE id = ?`;
  db.query(sql, [...values, id], (err) => {
    if (err) {
      console.error("MySQL Error:", err.sqlMessage || err);
      return res.status(500).json({ error: err.sqlMessage || String(err) });
    }
    res.json({ message: "User info updated successfully" });
  });
};
