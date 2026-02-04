let thisPlan = [];         // initialize as empty array so it exists
let currentTask = 0; 
thisPlan = JSON.parse(localStorage.getItem('thisPlan')) || [];

mins = (localStorage.getItem('numOfMins'));

function toNextTask() { //returns an object task
    if (currentTask < thisPlan.length - 1) {
        currentTask++;
        return thisPlan[currentTask];
    }
    else {
        //decide what to do when all tasks are done? Go to celebration page
        console.log("all tasks done!")
        window.location.href = "../pages/congradulations.html"
        return;
    }
}

function getTaskLength(taskIndex) {
    return thisPlan[taskIndex].minutes; //returns num of mins of the task
}

function isBreak(taskIndex) {
    let task = thisPlan[taskIndex];
    if (task.type === "break") {
        return true;
    }
    return false;
}

function showCurrentTask() {
    console.log("showing current task");
    let taskName = thisPlan[currentTask].name;
    document.getElementById('currentTask').innerHTML = `Current Task: ${taskName}`;
}

// function getTaskList(){
//     let taskList = [];
//     for (let i = 0; i < thisPlan.length; i++){
//         taskList[i] = thisPlan[i].name;
//     }
//     return taskList;
// }

renderAgenda();

function renderAgenda() {
    const agendaOl = document.getElementById("agendaList");
    agendaOl.innerHTML = ""; // clear existing items

    for (let i = 0; i < thisPlan.length; i++) {
        const li = document.createElement("li");
        li.innerText = "(" + thisPlan[i].minutes + " mins) "+ thisPlan[i].name;
        agendaOl.appendChild(li);
    }
}
