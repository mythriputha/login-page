const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "192.168.100.7",
  user: "sagarsoft",  
  password: "Mysql@123",
  database: "info"
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
    return;
  }
  console.log("MySQL Connected!");
});

module.exports = db;

