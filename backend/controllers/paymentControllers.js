const db = require("../db");

const getPayments = (req, res) => {

    const sql = "SELECT * FROM payment";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).send(err);
        }

        res.json(result);

    });

};

const addPayment = (req, res) => {

    const {
        reservation_id,
        payment_mode,
        payment_date,
        amount
    } = req.body;

    const sql = `
        INSERT INTO payment
        (reservation_id, payment_mode, payment_date, amount)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            reservation_id,
            payment_mode,
            payment_date,
            amount
        ],
        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            res.send("Payment Added Successfully");

        }
    );

};

module.exports = {
    getPayments,
    addPayment
};