const express = require("express");

const router = express.Router();

const {
    getGuests,
    addGuest
} = require("../controllers/guestControllers");

router.get("/", getGuests);

router.post("/", addGuest);

module.exports = router;