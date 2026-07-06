function addTask() {

    const input = document.getElementById("taskInput");

    if(input.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    const task = createTask(input.value);

    document.getElementById("backlog").appendChild(task);

    input.value="";

    saveBoard();
}

function createTask(text){

    const task = document.createElement("div");

    task.className="task";
    task.draggable=true;
    task.id="task-"+Date.now();

    task.addEventListener("dragstart",drag);

    task.innerHTML=`
        <p>${text}</p>
        <button class="delete-btn"
        onclick="deleteTask('${task.id}')">
        Delete
        </button>
    `;

    return task;
}

function drag(event){
    event.dataTransfer.setData("text",event.target.id);
}

function allowDrop(event){
    event.preventDefault();
}

function drop(event){
    event.preventDefault();

    const taskId=event.dataTransfer.getData("text");

    const task=document.getElementById(taskId);

    event.target.appendChild(task);

    saveBoard();
}

function deleteTask(id){
    document.getElementById(id).remove();
    saveBoard();
}

function saveBoard(){

    const data={

        backlog:document.getElementById("backlog").innerHTML,
        todo:document.getElementById("todo").innerHTML,
        progress:document.getElementById("progress").innerHTML,
        review:document.getElementById("review").innerHTML,
        done:document.getElementById("done").innerHTML
    };

    localStorage.setItem(
        "kanbanData",
        JSON.stringify(data)
    );
}

function loadBoard(){

    const data=JSON.parse(
        localStorage.getItem("kanbanData")
    );

    if(!data) return;

    document.getElementById("backlog").innerHTML=data.backlog;
    document.getElementById("todo").innerHTML=data.todo;
    document.getElementById("progress").innerHTML=data.progress;
    document.getElementById("review").innerHTML=data.review;
    document.getElementById("done").innerHTML=data.done;

    document.querySelectorAll(".task").forEach(task=>{
        task.addEventListener("dragstart",drag);
    });
}

loadBoard();