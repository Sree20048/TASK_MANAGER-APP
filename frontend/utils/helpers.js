
/* ==============================
   DOM HELPERS
============================== */

// Shortcut for getElementById
function $(id){
    return document.getElementById(id);
}

// Query selector
function qs(selector){
    return document.querySelector(selector);
}

// Create element
function createEl(tag, className="", text=""){
    let el = document.createElement(tag);
    if(className) el.className = className;
    if(text) el.innerText = text;
    return el;
}


/* ==============================
   VALIDATION HELPERS
============================== */

// Check empty
function isEmpty(value){
    return !value || value.trim()==="";
}

// Email validation
function isEmail(email){
    return /\S+@\S+\.\S+/.test(email);
}

// Password strength
function isStrongPassword(pass){
    return pass.length >= 4;
}


/* ==============================
   LOCAL STORAGE HELPERS
============================== */

function setLocal(key, data){
    localStorage.setItem(key, JSON.stringify(data));
}

function getLocal(key){
    try{
        return JSON.parse(localStorage.getItem(key)) || [];
    }catch{
        return [];
    }
}

function removeLocal(key){
    localStorage.removeItem(key);
}


/* ==============================
   DATE & TIME HELPERS
============================== */

// Today date
function today(){
    return new Date().toISOString().split("T")[0];
}

// Format date
function formatDate(date){
    if(!date) return "";
    return new Date(date).toLocaleDateString();
}

// Check overdue
function isOverdue(date){
    if(!date) return false;
    return date < today();
}


/* ==============================
   NOTIFICATION HELPER
============================== */

function notify(title, msg){
    if(!("Notification" in window)) return;

    if(Notification.permission === "granted"){
        new Notification(title, {body: msg});
    }else{
        Notification.requestPermission();
    }
}


/* ==============================
   UI HELPERS
============================== */

// Show message
function showMsg(el, text, color="white"){
    el.innerText = text;
    el.style.color = color;
}

// Clear input fields
function clearInputs(...inputs){
    inputs.forEach(i => i.value = "");
}

// Toggle class
function toggleClass(el, cls){
    el.classList.toggle(cls);
}


/* ==============================
   RANDOM ID GENERATOR
============================== */

function generateID(){
    return "_" + Math.random().toString(36).substr(2,9);
}


/* ==============================
   TASK UTILITIES
============================== */

// Filter tasks
function filterList(tasks, key, value){
    if(!value) return tasks;
    return tasks.filter(t => t[key] === value);
}

// Search tasks
function searchList(tasks, text){
    if(!text) return tasks;
    return tasks.filter(t => t.text.toLowerCase().includes(text.toLowerCase()));
}

// Count completed
function countCompleted(tasks){
    return tasks.filter(t => t.completed).length;
}


/* ==============================
   THEME (DARK MODE)
============================== */

function saveTheme(mode){
    localStorage.setItem("theme", mode);
}

function loadTheme(){
    let t = localStorage.getItem("theme");
    if(t === "dark"){
        document.body.classList.add("dark");
    }
}

function toggleTheme(){
    document.body.classList.toggle("dark");

    let mode = document.body.classList.contains("dark") ? "dark":"light";
    saveTheme(mode);
}


/* ==============================
   TOAST MESSAGE (ADVANCED)
============================== */

function toast(msg){
    let t = document.createElement("div");
    t.innerText = msg;

    t.style.position = "fixed";
    t.style.bottom = "20px";
    t.style.left = "50%";
    t.style.transform = "translateX(-50%)";
    t.style.background = "#333";
    t.style.color = "#fff";
    t.style.padding = "10px 20px";
    t.style.borderRadius = "8px";
    t.style.zIndex = "999";

    document.body.appendChild(t);

    setTimeout(()=>t.remove(),2000);
}