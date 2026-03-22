const router = require("express").Router();
const Cylinder = require("../models/Cylinder");
const Transaction = require("../models/Transaction");

// Detailed Transaction Register Date-wise, Trans-wise
router.get("/transactions", async (req, res) => {
    try {
        const { startDate, endDate, type } = req.query;
        let query = {};
        
        if (startDate && endDate) {
            query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
        }
        if (type) query.type = type;

        const transactions = await Transaction.find(query)
            .populate("party", "name type GSTIN")
            .sort({ date: -1, createdAt: -1 });
            
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Party-wise Transaction Register
router.get("/party/:partyId", async (req, res) => {
    try {
        const transactions = await Transaction.find({ party: req.params.partyId })
            .populate("party", "name type GSTIN")
            .sort({ date: -1 });
            
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Cylinder Stock Ledger
router.get("/ledger", async (req, res) => {
    try {
        // Aggregate cylinders based on status and holder
        const stats = await Cylinder.aggregate([
            {
                $group: {
                    _id: { status: "$status", holder: "$holder" },
                    count: { $sum: 1 }
                }
            }
        ]);

        const partyStats = await Cylinder.aggregate([
            { $match: { holder: { $in: ["CUSTOMER", "SUPPLIER"] } } },
            {
                $group: {
                    _id: { party: "$party", holder: "$holder", status: "$status" },
                    count: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: "parties",
                    localField: "_id.party",
                    foreignField: "_id",
                    as: "partyDetails"
                }
            },
            { $unwind: "$partyDetails" }
        ]);

        res.json({ overall: stats, byParty: partyStats });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 60 Days Expirable Cylinder Alert Report
router.get("/alerts", async (req, res) => {
    try {
        const today = new Date();
        const sixtyDaysFromNow = new Date();
        sixtyDaysFromNow.setDate(today.getDate() + 60);

        const expiringCylinders = await Cylinder.find({
            status: "FILLED",
            expiryDate: { $lte: sixtyDaysFromNow, $gte: today }
        }).populate("party", "name");

        const expiredCylinders = await Cylinder.find({
            status: "FILLED",
            expiryDate: { $lt: today }
        }).populate("party", "name");

        res.json({
            expiringSoon: expiringCylinders,
            alreadyExpired: expiredCylinders
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
