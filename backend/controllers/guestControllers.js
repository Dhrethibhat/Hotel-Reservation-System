const db = require("../db");

const getGuests = (req, res) => {

    const sql = "SELECT * FROM guest";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).send(err);
        }

        res.json(result);

    });

};

const addGuest = (req, res) => {

    const {
        guest_name,
        phone_no,
        email,
        address
    } = req.body;

    const sql = `
        INSERT INTO guest
        (guest_name, phone_no, email, address)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [guest_name, phone_no, email, address],
        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            res.send("Guest Added Successfully");

        }
    );

};

module.exports = {
    getGuests,
    addGuest
};