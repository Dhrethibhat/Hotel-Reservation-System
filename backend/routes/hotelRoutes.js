const express = require("express");

const router = express.Router();

const {
    getHotels,
    addHotel
} = require("../controllers/hotelControllers");

router.get("/", getHotels);

router.post("/", addHotel);

module.exports = router;