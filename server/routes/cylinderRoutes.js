const router = require("express").Router();
const Cylinder = require("../models/Cylinder");

// Get all cylinders
router.get("/", async (req, res) => {
    const data = await Cylinder.find();
    res.json(data);
});

module.exports = router;