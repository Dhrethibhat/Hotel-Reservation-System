const db = require("../db");

const getStaff = (req, res) => {

    const sql = "SELECT * FROM staff";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).send(err);
        }

        res.json(result);

    });

};

const addStaff = (req, res) => {

    const {
        name,
        role,
        phone_no,
        salary,
        hotel_id
    } = req.body;

    const sql = `
        INSERT INTO staff
        (name, role, phone_no, salary, hotel_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, role, phone_no, salary, hotel_id],
        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            res.send("Staff Added Successfully");

        }
    );

};

module.exports = {
    getStaff,
    addStaff
};