const router = require("express").Router();
const Party = require("../models/Party");

router.post("/", async (req, res) => {
    const party = new Party(req.body);
    await party.save();
    res.json(party);
});

router.get("/", async (req, res) => {
    const data = await Party.find();
    res.json(data);
});

module.exports = router;