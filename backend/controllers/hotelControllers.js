const db = require("../db");

const getHotels = (req, res) => {

    const sql = "SELECT * FROM hotel";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).send(err);
        }

        res.json(result);

    });

};

const addHotel = (req, res) => {

    const {
        hotel_name,
        location,
        phone_no,
        email
    } = req.body;

    const sql = `
        INSERT INTO hotel
        (hotel_name, location, phone_no, email)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [hotel_name, location, phone_no, email],
        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            res.send("Hotel Added Successfully");

        }
    );

};

module.exports = {
    getHotels,
    addHotel
};