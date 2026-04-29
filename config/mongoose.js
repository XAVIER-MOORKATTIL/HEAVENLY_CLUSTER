const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to the Heavenly Cluster: MongoDB Atlas"))
  .catch((err) => console.log("Error connecting to the Pit: ", err));

module.exports = mongoose.connection;