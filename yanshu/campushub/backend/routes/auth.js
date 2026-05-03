const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Mock Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        // In a real app, hash password here using bcrypt
        const newUser = new User({ name, email, password, role });
        const savedUser = await newUser.save();
        res.status(201).json({ message: 'User registered successfully', user: savedUser });
    } catch (err) {
        res.status(400).json({ error: 'Failed to register', details: err });
    }
});

// Mock Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        // In a real app, generate JWT token here
        res.json({ message: 'Login successful', user });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
