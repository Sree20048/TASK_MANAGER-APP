function validateEmail(email){
    return /\S+@\S+\.\S+/.test(email);
}

async function signup(){
    let msg = document.getElementById("msg");
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

    if(!name) return msg.innerText="Name required";
    if(!validateEmail(email)) return msg.innerText="Invalid Email";
    if(pass.length < 4) return msg.innerText="Weak password";
    if(pass !== confirm) return msg.innerText="Passwords not match";

    try {
        const data = await request("/api/auth/signup","POST",{email,password:pass,name});
        msg.innerText = data.msg;
        if(data.msg === "Signup successful"){
            document.getElementById("name").value = "";
            document.getElementById("confirmPassword").value = "";
        }
    } catch (err) {
        msg.innerText = err.message;
    }
}

async function login(){
    let msg = document.getElementById("msg");
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if(!email || !pass) return msg.innerText = "Email and password required";

    try {
        const data = await request("/api/auth/login","POST",{email,password:pass});
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", data.user.email);
        window.location.href = "task.html";
    } catch (err) {
        msg.innerText = err.message;
    }
}

function logout(){
    localStorage.clear();
    location="index.html";
}