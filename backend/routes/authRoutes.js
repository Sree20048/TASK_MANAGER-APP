const express = require("express");
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readJSON: readFile, writeJSON: writeFile, generateId } = require("../utils/helpers");

const USERS = "users.json";

/* ================= SIGNUP ================= */
router.post("/signup", async (req, res) => {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ msg: "All fields required" });
    }

    let users = readFile(USERS);

    if (users[email]) {
        return res.status(400).json({ msg: "User already exists" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        users[email] = {
            id: generateId(),
            name,
            password: hashedPassword,
            createdAt: new Date()
        };

        writeFile(USERS, users);

        res.status(201).json({ msg: "Signup successful" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error" });
    }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    let users = readFile(USERS);

    if (!users[email]) {
        return res.status(401).json({ msg: "Invalid credentials" });
    }

    try {
        const match = await bcrypt.compare(password, users[email].password);
        if (!match) {
            return res.status(401).json({ msg: "Invalid credentials" });
        }

        const token = jwt.sign({ id: users[email].id }, process.env.SECRET_KEY);

        return res.status(200).json({
            msg: "Login Success",
            token,
            user: {
                email,
                name: users[email].name
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error" });
    }
});

/* ================= GET USER ================= */
router.get("/user/:email", (req, res) => {
    let users = readFile(USERS);
    let user = users[req.params.email];

    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
});

module.exports = router;