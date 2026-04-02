// backend/utils/helpers.js
const fs = require("fs");
const path = require("path");
const bcrypt = require('bcryptjs');

// ===== File Read/Write Helpers =====
function readJSON(filePath) {
  try {
    const fullPath = path.join(__dirname, "..", "data", filePath);
    if (!fs.existsSync(fullPath)) return [];
    const data = fs.readFileSync(fullPath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading file:", err);
    return [];
  }
}

function writeJSON(filePath, data) {
  try {
    const fullPath = path.join(__dirname, "..", "data", filePath);
    fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing file:", err);
  }
}

// ===== Password Helpers =====
async function hashPassword(password) {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

async function comparePassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

// ===== ID Generator =====
function generateId() {
  return Date.now().toString();
}

// ===== Export all functions =====
module.exports = {
  readJSON,
  writeJSON,
  hashPassword,
  comparePassword,
  generateId,
};