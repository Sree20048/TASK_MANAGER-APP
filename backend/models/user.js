// backend/models/User.js
const helpers = require("../utils/helpers");
const path = "users.json"; // data/users.json

// Get all users
function getAllUsers() {
  return helpers.readJSON(path);
}

// Save all users
function saveAllUsers(users) {
  helpers.writeJSON(path, users);
}

module.exports = {
  getAllUsers,
  saveAllUsers
};