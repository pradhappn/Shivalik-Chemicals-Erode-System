const router = require("express").Router();
const Cylinder = require("../models/Cylinder");
const Transaction = require("../models/Transaction");

// PURCHASE (Receipt from Supplier)
router.post("/purchase", async (req, res) => {
    try {
        const { party, cylinders, date, purchaseBillNo, purchaseBillDate, mfgDate } = req.body;

        for (let num of cylinders) {
            let fillDate = mfgDate ? new Date(mfgDate) : new Date(date);
            let expiry = new Date(fillDate);
            expiry.setDate(expiry.getDate() + 90);

            // Upsert cylinder logic -> if it already exists, update it, else create
            await Cylinder.findOneAndUpdate(
                { cylinderId: num },
                {
                    status: "FILLED",
                    holder: "COMPANY", // Currently in Company
                    party: party,      // Sourced from this supplier
                    mfgDate: fillDate,
                    expiryDate: expiry
                },
                { upsert: true, new: true }
            );
        }

        const transaction = await Transaction.create({ 
            type: "PURCHASE", 
            party, 
            cylinders, 
            date,
            purchaseBillNo,
            purchaseBillDate
        });

        res.status(201).json(transaction);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ISSUE (Sales to Customer)
router.post("/issue", async (req, res) => {
    try {
        const { party, cylinders, date, salesInvoiceNo, salesInvoiceDate } = req.body;

        await Cylinder.updateMany(
            { cylinderId: { $in: cylinders } },
            { 
                holder: "CUSTOMER",
                party: party 
            }
        );

        const transaction = await Transaction.create({ 
            type: "ISSUE", 
            party, 
            cylinders, 
            date,
            salesInvoiceNo,
            salesInvoiceDate
        });

        res.status(201).json(transaction);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// EMPTY RECEIVE (From Customer)
router.post("/empty", async (req, res) => {
    try {
        const { party, cylinders, date } = req.body;

        await Cylinder.updateMany(
            { cylinderId: { $in: cylinders } },
            { 
                status: "EMPTY", 
                holder: "COMPANY",
                party: party // Registering that it came back from this customer
            }
        );

        const transaction = await Transaction.create({ 
            type: "EMPTY_RECEIVE", 
            party, 
            cylinders, 
            date 
        });

        res.status(201).json(transaction);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// EMPTY RETURN (To Supplier)
router.post("/return", async (req, res) => {
    try {
        const { party, cylinders, date } = req.body;

        await Cylinder.updateMany(
            { cylinderId: { $in: cylinders } },
            { 
                holder: "SUPPLIER",
                party: party 
            }
        );

        const transaction = await Transaction.create({ 
            type: "EMPTY_RETURN", 
            party, 
            cylinders, 
            date 
        });

        res.status(201).json(transaction);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET ALL
router.get("/", async (req, res) => {
    try {
        // Populate party details to get names instead of raw ObjectId
        const data = await Transaction.find().populate('party', 'name').sort({ date: -1 });
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;