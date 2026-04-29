const express = require('express');
const path = require('path');
require('dotenv').config();

// The Single Declaration of the Heavenly Cluster Connection
const db = require('./config/mongoose');

const app = express();
const port = process.env.PORT || 8000;

// Set the View Engine to EJS (High-Level Design)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use Express Router (The Path of the Chosen)
// This links to your routes/index.js which calls the controller
app.use('/', require('./routes')); 

app.listen(port, (err) => {
    if (err) { 
        console.log(`Up-Serve interrupted: ${err}`); 
        return; 
    }
    console.log(`Server enthroned on Port: ${port}`);
    console.log(`Status: ABSOLUTELY YES`);
});