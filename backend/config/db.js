const fs = require("fs");
const path = require("path");

/* ===============================
   FILE PATHS
=============================== */
const DATA_DIR = path.join(__dirname, "../data");

const USERS_FILE = path.join(DATA_DIR, "users.json");
const TASKS_FILE = path.join(DATA_DIR, "tasks.json");

/* ===============================
   INIT DATABASE
=============================== */
function initDB(){
    if(!fs.existsSync(DATA_DIR)){
        fs.mkdirSync(DATA_DIR);
    }

    if(!fs.existsSync(USERS_FILE)){
        fs.writeFileSync(USERS_FILE, JSON.stringify({}));
    }

    if(!fs.existsSync(TASKS_FILE)){
        fs.writeFileSync(TASKS_FILE, JSON.stringify({}));
    }
}

/* ===============================
   READ
=============================== */
function read(file){
    try{
        return JSON.parse(fs.readFileSync(file));
    }catch{
        return {};
    }
}

/* ===============================
   WRITE
=============================== */
function write(file,data){
    fs.writeFileSync(file, JSON.stringify(data,null,2));
}

/* ===============================
   USERS OPERATIONS
=============================== */
function getUsers(){
    return read(USERS_FILE);
}

function saveUsers(data){
    write(USERS_FILE,data);
}

/* ===============================
   TASK OPERATIONS
=============================== */
function getTasks(){
    return read(TASKS_FILE);
}

function saveTasks(data){
    write(TASKS_FILE,data);
}

/* ===============================
   EXPORT
=============================== */
module.exports = {
    initDB,
    getUsers,
    saveUsers,
    getTasks,
    saveTasks
};