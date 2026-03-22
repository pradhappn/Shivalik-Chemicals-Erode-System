const mongoose = require("mongoose");

const associateMasterSchema = new mongoose.Schema({
    masterType: { 
        type: String, 
        required: true,
        enum: ["PARTY_GROUP", "LOCATION", "STATE", "ITEM_GROUP", "ITEM_UNIT"]
    },
    value: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("AssociateMaster", associateMasterSchema);
