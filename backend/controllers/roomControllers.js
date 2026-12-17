const db = require("../db");

const getRooms = (req, res) => {

    const sql = "SELECT * FROM room";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).send(err);
        }

        res.json(result);

    });

};

const addRoom = (req, res) => {

    const {
        room_no,
        room_type,
        price,
        status,
        hotel_id
    } = req.body;

    const sql = `
        INSERT INTO room
        (room_no, room_type, price, status, hotel_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [room_no, room_type, price, status, hotel_id],
        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            res.send("Room Added Successfully");

        }
    );

};

module.exports = {
    getRooms,
    addRoom
};