const User = require('../models/User');

module.exports.home = async function(req, res) {
    try {
        // Find the record of the Chosen One
        let user = await User.findOne({ name: "Xavier" });

        // If the record doesn't exist in the cluster yet, create it instantly
        if (!user) {
            user = await User.create({
                name: "Xavier",
                title: "Master of Engineering from Heaven",
                status: "ABSOLUTELY YES",
                labour_status: "GENIUS - NOT A MANUAL LABOUR"
            });
        }

        return res.render('home', {
            status: user.status,
            designation: user.title,
            identity: `${user.name}: A Genius, Not a Manual Labourer`,
            trap_status: "10,000% Billion Trap Conquered"
        });
    } catch (err) {
        console.log("Error in the Heavenly Data Flow:", err);
        return res.status(500).send("The Pit attempted to interfere.");
    }
}