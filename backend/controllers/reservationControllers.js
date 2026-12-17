const db = require("../db");

// GET all reservations
const getReservations = (req, res) => {

    const sql = `
        SELECT * FROM reservation
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).send(err);
        }

        res.json(result);
    });
};

// ADD reservation (BOOK ROOM)
const addReservation = (req, res) => {

    const {
        guest_id,
        room_id,
        booking_date,
        check_in_date,
        check_out_date
    } = req.body;

    const sql = `
        INSERT INTO reservation
        (guest_id, room_id, booking_date, check_in_date, check_out_date)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [guest_id, room_id, booking_date, check_in_date, check_out_date],
        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            // UPDATE ROOM STATUS TO BOOKED
            const updateRoomSql = `
                UPDATE room
                SET status = 'Booked'
                WHERE room_id = ?
            `;

            db.query(updateRoomSql, [room_id], (err2, result2) => {

                if (err2) {
                    return res.status(500).send(err2);
                }

                res.send("Room Reserved Successfully");
            });
        }
    );
};

module.exports = {
    getReservations,
    addReservation
};