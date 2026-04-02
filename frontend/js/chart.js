async function loadChart(){
    let tasks = await request("/api/tasks");

    let done = tasks.filter(t=>t.completed).length;
    let pending = tasks.length - done;

    document.getElementById("total").innerText = tasks.length;
    document.getElementById("completed").innerText = done;
    document.getElementById("pending").innerText = pending;

    new Chart(document.getElementById("chart"),{
        type:"doughnut",
        data:{
            labels:["Completed","Pending"],
            datasets:[{
                data:[done,pending],
                backgroundColor:["#00ff87","#ff6b6b"]
            }]
        }
    });
}

loadChart();