const mysql = require("mysql2");

const db = mysql.createConnection({
   host: "192.168.100.7",
  user: "sagarsoft",  
  password: "Mysql@123",
  database: "info",
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
  } else {
    console.log("✅ MySQL Connected successfully!");
  }
  db.end();
});
