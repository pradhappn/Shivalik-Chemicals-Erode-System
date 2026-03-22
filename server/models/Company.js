const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: String,
    location: String,
    city_district: String,
    state: String,
    pincode: String,
    GSTIN: String,
    contactNos: String,
    email: String
}, { timestamps: true });

module.exports = mongoose.model("Company", companySchema);
