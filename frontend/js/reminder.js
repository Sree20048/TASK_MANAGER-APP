if("Notification" in window){
    Notification.requestPermission();
}

setInterval(async ()=>{
    let user = localStorage.getItem("user");
    if(!user) return;

    let tasks = await request("/tasks/"+user);
    let today = new Date().toISOString().split("T")[0];

    tasks.forEach(t=>{
        if(t.date === today && !t.notified){
            new Notification("Task Due 🔔", {
                body: t.text
            });
            t.notified = true;
        }
    });

},60000);