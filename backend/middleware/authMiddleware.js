
const jwt = require('jsonwebtoken');
const { readJSON } = require("../utils/helpers");

const USERS = "../data/users.json";

/* ===============================
   AUTH MIDDLEWARE
=============================== */

function authMiddleware(req, res, next){

    try{
        // Get token from headers
        let token = req.headers["authorization"];

        if(!token){
            return res.status(401).json({ msg: "No token provided" });
        }

        // Remove "Bearer "
        if(token.startsWith("Bearer ")){
            token = token.slice(7);
        }

        // Verify JWT
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        let users = readJSON(USERS);

        // Find user by id
        let userEntry = Object.entries(users).find(
            ([email, data]) => data.id === decoded.id
        );

        if(!userEntry){
            return res.status(401).json({ msg: "User not found" });
        }

        let [email, userData] = userEntry;

        // Attach user to request
        req.user = {
            id: userData.id,
            email,
            name: userData.name
        };

        next();

    }catch(err){
        console.error("Auth Error:", err.message);
        res.status(401).json({ msg: "Invalid token" });
    }
}

module.exports = authMiddleware;

/* ===============================
   OPTIONAL ROLE CHECK
=============================== */

function adminOnly(req, res, next){
    if(req.user && req.user.role === "admin"){
        return next();
    }
    return res.status(403).json({ msg: "Admin only" });
}

/* ===============================
   EXPORT
=============================== */

module.exports = {
    authMiddleware,
    adminOnly
};