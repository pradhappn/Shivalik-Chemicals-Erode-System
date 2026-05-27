const router = require("express").Router();
const Company = require("../models/Company");
const Party = require("../models/Party");
const Item = require("../models/Item");
const AssociateMaster = require("../models/AssociateMaster");

// === COMPANY ROUTES ===
router.post("/company", async (req, res) => {
    try {
        const company = await Company.create(req.body);
        res.status(201).json(company);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
router.get("/company", async (req, res) => {
    try {
        const companies = await Company.find();
        res.json(companies);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === PARTY ROUTES ===
router.post("/party", async (req, res) => {
    try {
        const party = await Party.create(req.body);
        res.status(201).json(party);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
router.get("/party", async (req, res) => {
    try {
        const parties = await Party.find();
        res.json(parties);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === ITEM ROUTES ===
router.post("/item", async (req, res) => {
    try {
        const item = await Item.create(req.body);
        res.status(201).json(item);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
router.get("/item", async (req, res) => {
    try {
        const items = await Item.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put("/company/:id", async (req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(company);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put("/party/:id", async (req, res) => {
    try {
        const party = await Party.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(party);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put("/item/:id", async (req, res) => {
    try {
        const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(item);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// === ASSOCIATE MASTER ROUTES ===
router.post("/associate", async (req, res) => {
    try {
        const master = await AssociateMaster.create(req.body);
        res.status(201).json(master);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
router.get("/associate/:type", async (req, res) => {
    try {
        const masters = await AssociateMaster.find({ masterType: req.params.type });
        res.json(masters);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.get("/associate", async (req, res) => {
    try {
        const masters = await AssociateMaster.find();
        res.json(masters);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
