const mongoose = require("mongoose")

const footballSchema = new mongoose.Schema({
    club: {
        type: String,
        default: "Annie FC",
    },
    playerName: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true,
    },
    number: {
        type: Number,
        required: true,
        unique: true,
        min: 1,
        max: 99
    },
    country: {
        type: String,
        required: true
    },
    position: {
        type: String,
        enum: ["goalkeeper", "leftwing", "rightwing", "center-forward", "attacking-midfielder", "defensive-midfielder", "left-back", "right-back", "center-back"],
        lowercase: true
    },
        substitute: {
        type: String,
        enum: ["Goalkeeper", "Forward", "Midfielder"]
    },
});


const footballModel = mongoose.model("FootballPlayer", footballSchema);
module.exports = footballModel;
