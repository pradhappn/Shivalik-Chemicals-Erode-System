const mongoose = require("mongoose");

const cylinderSchema = new mongoose.Schema({
    cylinderId: { type: String, required: true, unique: true },
    status: { type: String, enum: ["FILLED", "EMPTY"], required: true },
    holder: { type: String, enum: ["COMPANY", "CUSTOMER", "SUPPLIER"], required: true },
    party: { type: mongoose.Schema.Types.ObjectId, ref: "Party" }, // Which customer/supplier it belongs to/is with
    mfgDate: Date,
    expiryDate: Date,
    item: { type: mongoose.Schema.Types.ObjectId, ref: "Item" }
}, { timestamps: true });

module.exports = mongoose.model("Cylinder", cylinderSchema);