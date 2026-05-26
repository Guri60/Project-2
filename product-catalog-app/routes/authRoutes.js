const express = require('express');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Product = require('../models/Product');

const router = express.Router();

// =====================
// LOGIN PAGE (GET)
// =====================
router.get('/login', (req, res) => {
    res.render('login');
});

// =====================
// SIGNUP PAGE (GET)
// =====================
router.get('/signup', (req, res) => {
    res.render('signup');
});

// =====================
// SIGNUP USER (POST)
// =====================
router.post('/signup', async (req, res) => {

    try {

        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.send("All fields required");
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.redirect('/login');

    } catch (err) {
        console.log(err);
        res.send("Signup error");
    }
});

// =====================
// LOGIN USER (POST)
// =====================
router.post('/login', async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.send("All fields required");
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User not found");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.send("Wrong password");
        }

        req.session.userId = user._id;

        res.redirect('/dashboard');

    } catch (err) {
        console.log(err);
        res.send("Login error");
    }

});

// =====================
// DASHBOARD
// =====================
router.get('/dashboard', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect('/login');
    }

    const products = await Product.find();

    res.render('dashboard', { products });
});

// =====================
// LOGOUT
// =====================
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
});

module.exports = router;