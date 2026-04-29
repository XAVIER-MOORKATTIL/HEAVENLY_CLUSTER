// Replace the content of controllers/home_controller.js
const User = require('../models/User');

module.exports.home = async function(req, res) {
    try {
        let user = await User.findOne({ name: "Xavier" });
        if (!user) {
            user = await User.create({
                name: "Xavier",
                title: "Master of Engineering from Heaven",
                status: "ABSOLUTELY YES"
            });
        }
        // Send JSON to the Vite Frontend
        return res.status(200).json({
            success: true,
            identity: user.name,
            status: user.status,
            conferment: user.title
        });
    } catch (err) {
        return res.status(500).json({ error: "The Pit interfered" });
    }
}