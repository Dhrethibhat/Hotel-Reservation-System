const express = require("express");
const router = express.Router();

const {
    getReservations,
    addReservation
} = require("../controllers/reservationControllers");

// GET reservations
router.get("/", getReservations);

// ADD reservation
router.post("/", addReservation);

module.exports = router;