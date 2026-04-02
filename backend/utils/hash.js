
const crypto = require("crypto");

/* ===============================
   CONFIG
=============================== */
const SALT_LENGTH = 16;
const ITERATIONS = 1000;
const KEY_LENGTH = 64;
const DIGEST = "sha512";

/* ===============================
   GENERATE SALT
=============================== */
function generateSalt(){
    return crypto.randomBytes(SALT_LENGTH).toString("hex");
}

/* ===============================
   HASH PASSWORD
=============================== */
function hashPassword(password){
    const salt = generateSalt();

    const hash = crypto.pbkdf2Sync(
        password,
        salt,
        ITERATIONS,
        KEY_LENGTH,
        DIGEST
    ).toString("hex");

    return `${salt}:${hash}`;
}

/* ===============================
   VERIFY PASSWORD
=============================== */
function verifyPassword(password, storedHash){
    const [salt, originalHash] = storedHash.split(":");

    const hash = crypto.pbkdf2Sync(
        password,
        salt,
        ITERATIONS,
        KEY_LENGTH,
        DIGEST
    ).toString("hex");

    return hash === originalHash;
}

/* ===============================
   EXTRA SECURITY HELPERS
=============================== */

// Generate random token
function generateToken(){
    return crypto.randomBytes(24).toString("hex");
}

// Simple hash (for ids/tokens)
function simpleHash(data){
    return crypto.createHash("sha256").update(data).digest("hex");
}

/* ===============================
   EXPORT
=============================== */
module.exports = {
    hashPassword,
    verifyPassword,
    generateToken,
    simpleHash
};