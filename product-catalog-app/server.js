const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const app = express();

// =====================
// DATABASE
// =====================
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// =====================
// MIDDLEWARE
// =====================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use(express.static(path.join(__dirname, 'public')));

// =====================
// VIEW ENGINE
// =====================
app.set('view engine', 'ejs');

// =====================
// ROUTES (IMPORTANT FIX)
// =====================
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

app.use('/', authRoutes);
app.use('/', productRoutes);

// =====================
// HOME ROUTE
// =====================
app.get('/', (req, res) => {
    res.render('index');
});

// =====================
// START SERVER
// =====================
app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port 3000");
});