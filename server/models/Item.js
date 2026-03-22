const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    cylinderName: { type: String, required: true },
    make: String,
    type: String, // e.g. Chlorine, Ammonia
    unit: String // e.g. Kgs
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);
