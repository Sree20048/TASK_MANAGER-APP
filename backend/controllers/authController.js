// backend/controllers/authController.js
const User = require("../models/user"); // models/User.js, case-sensitive
const helpers = require("../utils/helpers");
const jwt = require("jsonwebtoken");

// Signup
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const users = User.getAllUsers();
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash password
    const hashedPassword = await helpers.hashPassword(password);

    // Create new user
    const newUser = {
      id: helpers.generateId(),
      name,
      email,
      password: hashedPassword
    };

    users.push(newUser);
    User.saveAllUsers(users);

    res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const users = User.getAllUsers();
    const user = users.find(u => u.email === email);
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const match = await helpers.comparePassword(password, user.password);
    if (!match) return res.status(400).json({ error: "Invalid credentials" });

    // Generate JWT
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({ message: "Login successful", token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};