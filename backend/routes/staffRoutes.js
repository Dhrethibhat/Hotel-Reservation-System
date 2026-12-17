const express = require("express");

const router = express.Router();

const {
    getStaff,
    addStaff
} = require("../controllers/staffControllers");

router.get("/", getStaff);

router.post("/", addStaff);

module.exports = router;