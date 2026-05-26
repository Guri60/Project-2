const express = require('express');
const multer = require('multer');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

// MULTER
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public/images'),
    filename: (req, file, cb) => cb(null, Date.now() + file.originalname)
});

const upload = multer({ storage });

// ADD PAGE
router.get('/add-product', auth, (req, res) => {
    res.render('addProduct');
});

// ADD PRODUCT
router.post('/add-product', upload.single('image'), async (req, res) => {

    let { title, description, price, imageUrl } = req.body;
    
     if (Array.isArray(imageUrl)) {
        imageUrl = imageUrl[0];
    }
    await Product.create({
        title,
        description,
        price,
        image: req.file ? req.file.filename : "",
        imageUrl: imageUrl || "",
    });

    res.redirect('/dashboard');
});

// EDIT PAGE
router.get('/edit-product/:id', auth, async (req, res) => {

    const product = await Product.findById(req.params.id);

    res.render('editProduct', { product });
});

// UPDATE
router.post('/edit-product/:id', auth, async (req, res) => {

    const { title, description, price } = req.body;

    await Product.findByIdAndUpdate(req.params.id, {
        title,
        description,
        price
    });

    res.redirect('/dashboard');
});

// DELETE
router.get('/delete-product/:id', auth, async (req, res) => {

    await Product.findByIdAndDelete(req.params.id);

    res.redirect('/dashboard');
});

// SEARCH
router.get('/search', auth, async (req, res) => {

    const q = req.query.q;

    const products = await Product.find({
        title: { $regex: q, $options: 'i' }
    });

    res.render('dashboard', { products });
});

module.exports = router;