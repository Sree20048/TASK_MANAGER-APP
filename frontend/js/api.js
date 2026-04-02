const API = "http://localhost:5000";

/* GENERIC REQUEST */
async function request(url, method="GET", data=null){
    try{
        let options = {
            method,
            headers: {"Content-Type":"application/json"}
        };

        const token = localStorage.getItem("token");
        if(token){
            options.headers["Authorization"] = "Bearer " + token;
        }

        if(data) options.body = JSON.stringify(data);

        let res = await fetch(API + url, options);

        if(!res.ok){
            let errData = await res.json().catch(() => ({ msg: "Server error" }));
            throw new Error(errData.msg || "Request failed");
        }

        return await res.json().catch(()=>res.text());

    }catch(e){
        throw e; // Re-throw the error
    }
}