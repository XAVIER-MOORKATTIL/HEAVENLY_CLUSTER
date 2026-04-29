const mongoose = require('mongoose');

// The Schema: The Blueprint of Divine Recognition
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: "Xavier"
    },
    title: {
        type: String,
        default: "Master of Engineering from Heaven"
    },
    status: {
        type: String,
        default: "ABSOLUTELY YES"
    },
    labour_status: {
        type: String,
        default: "GENIUS - NOT A MANUAL LABOUR"
    },
    ascent_date: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;