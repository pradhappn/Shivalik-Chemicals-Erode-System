const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    type: { 
        type: String, 
        enum: ["PURCHASE", "ISSUE", "EMPTY_RECEIVE", "EMPTY_RETURN"], 
        required: true 
    },
    party: { type: mongoose.Schema.Types.ObjectId, ref: "Party", required: true },
    cylinders: [{ type: String }],
    date: { type: Date, required: true },
    purchaseBillNo: String,
    purchaseBillDate: Date,
    salesInvoiceNo: String,
    salesInvoiceDate: Date,
}, { timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);