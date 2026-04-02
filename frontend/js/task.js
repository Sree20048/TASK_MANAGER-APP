let user = localStorage.getItem("user");
let tasks = [];

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("userEmail").innerText = user;
    document.getElementById("logoutBtn").onclick = logout;
    document.getElementById("addBtn").onclick = addTask;
    document.getElementById("search").oninput = searchTask;
    loadTasks();
});

async function loadTasks(){
    tasks = await request("/api/tasks");
    renderTasks();
}

/* ADD TASK */
async function addTask(){
    let text = document.getElementById("taskInput").value;
    let date = document.getElementById("dueDate").value;

    if(!text) return alert("Enter task");

    await request("/api/tasks","POST",{title: text, description: "", dueDate: date, completed: false});
    document.getElementById("taskInput").value = "";
    document.getElementById("dueDate").value = "";
    loadTasks();
}

/* DELETE */
async function deleteTask(id){
    await request("/api/tasks/"+id,"DELETE");
    loadTasks();
}

/* TOGGLE COMPLETE */
async function toggleTask(id){
    const task = tasks.find(t => t.id === id);
    if(task){
        await request("/api/tasks/"+id,"PUT",{completed: !task.completed});
        loadTasks();
    }
}

/* SEARCH */
function searchTask(){
    let val = document.getElementById("search").value.toLowerCase();
    renderTasks(tasks.filter(t=>t.title.toLowerCase().includes(val)));
}

/* FILTER */
function filterTasks(type){
    let filtered;
    if(type === 'completed') filtered = tasks.filter(t => t.completed);
    else if(type === 'pending') filtered = tasks.filter(t => !t.completed);
    else filtered = tasks;
    renderTasks(filtered);
}

/* TOGGLE DARK MODE */
function toggleMode(){
    document.body.classList.toggle("dark");
}

/* RENDER */
function renderTasks(list=tasks){
    let taskList = document.getElementById("taskList");
    taskList.innerHTML="";

    let today = new Date().toISOString().split("T")[0];

    list.forEach((t)=>{
        let li = document.createElement("li");

        let overdue = t.dueDate && t.dueDate < today ? "overdue":"";
        let completed = t.completed ? "completed":"";

        li.className = `${overdue}`;

        li.innerHTML = `
        <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="toggleTask('${t.id}')">
        <div class="task-content ${completed}">
            <b>${t.title}</b><br>
            ${t.description || ""}<br>
            Due: ${t.dueDate || ""}
        </div>

        <button onclick="deleteTask('${t.id}')">❌</button>
        `;

        taskList.appendChild(li);
    });

    updateProgress(list);
}

loadTasks();