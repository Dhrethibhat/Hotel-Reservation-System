const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "hotel_reservation_system"
});

db.connect((err) => {

    if (err) {
        console.log("Database Connection Failed");
    } else {
        console.log("Database Connected");
    }

});

module.exports = db;