const router = require("express").Router();
const Cylinder = require("../models/Cylinder");
const Transaction = require("../models/Transaction");

// Get all cylinders
router.get("/", async (req, res) => {
    try {
        const data = await Cylinder.find().populate("party", "name");
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get history of a single cylinder
router.get("/history/:cylinderId", async (req, res) => {
    try {
        const { cylinderId } = req.params;
        
        // Find current status
        const cylinder = await Cylinder.findOne({ cylinderId }).populate("party", "name");
        
        // Find all transactions involving this cylinder
        const transactions = await Transaction.find({ cylinders: cylinderId })
            .populate("party", "name")
            .sort({ date: 1, createdAt: 1 }); // Chronological order

        res.json({ cylinder, transactions });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;