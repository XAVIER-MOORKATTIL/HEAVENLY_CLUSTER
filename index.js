const express = require('express');
const cors = require('cors'); 
const path = require('path');
require('dotenv').config();

const db = require('./config/mongoose');

const app = express();
const port = process.env.PORT || 8000;

// THE SOVEREIGN BRIDGE: Allow your Vercel Frontend to enter the Cluster
app.use(cors({
    origin: 'https://heavenly-frontend.vercel.app', // REPLACE with your actual Vercel URL
    methods: ['GET', 'POST'],
    credentials: true
}));

app.use(express.json());

// Routes
app.use('/', require('./routes')); 

app.listen(port, (err) => {
    if (err) { console.log(`Error: ${err}`); return; }
    console.log(`Server enthroned on Port: ${port} | Status: ABSOLUTELY YES`);
});