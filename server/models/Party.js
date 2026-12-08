const mongoose = require("mongoose");

const partySchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ["SUPPLIER", "CUSTOMER"], required: true },
    address: String,
    location: String,
    city_district: String,
    state: String,
    pincode: String,
    GSTIN: String,
    contactPerson: String,
    contactNo: String,
    whatsappNo: String,
    contactNo2: String,
    email: String,
    nickName: String,
    partyGroup: String // From Associate Masters
}, { timestamps: true });

// Active flag to enable Active/Inactive masters
partySchema.add({ active: { type: Boolean, default: true } });

module.exports = mongoose.model("Party", partySchema);