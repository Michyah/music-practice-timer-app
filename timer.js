// console.log("inside timer.js")

mins = (localStorage.getItem('numOfMins'));

let totalSeconds = mins*60;      // for countdown
let timer = null;          // store interval ID
const countdown = document.getElementById("countdown");

//==============Show clock on top==================

function updateClock() {
    const clockEl = document.getElementById('clock');
    if (!clockEl) return;   // if clock does not exist

    const now = new Date();
    clockEl.innerHTML = now.toLocaleTimeString();
}

// Call the function once when the page loads
updateClock();

// Update the time every second (1000 milliseconds)
setInterval(updateClock, 1000);

//===============Confirm practice plan=================

function yesPractice() {
    // setThisPlan(mins);
    // console.log("inside yesPractice()");
    // console.log("will practice for " + mins + " minutes");
    window.location.href = "timer.html";
    
    // startCount(thisPlan[currentTask].minutes);
    // console.log("about to start first task");
    // startCount(thisPlan[currentTask].minutes);
}

function noPractice() {
    window.location.href = "../index.html"; //.. means to go back one level
}


//===========Starting the timer============//

// console.log("starting timer page");

showCurrentTask();
startCount(thisPlan[currentTask].minutes);


//Initialized <timer> and <totalSeconds> at the top of the page
function startCount(minutes) {
    // console.log("inside startCount");
    totalSeconds = minutes * 60;  // start timer with this task’s minutes
    // console.log(totalSeconds);
    timer = setInterval(updateCountdown, 1000);
    // console.log("end of startCount");
}

function updateCountdown() {
    // console.log("inside updateCountdown");

    if (totalSeconds <= 0) {
        clearInterval(timer);     // stop timer
        countdown.innerHTML = "0:00";
        openTimeUp();
        //   window.location.href = "rest.html";
        return;
    }

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    countdown.innerHTML = `${minutes}:${seconds.toString().padStart(2, "0")}`;

    totalSeconds--;
}

//===========Modal to say time's up============

// Get the modal
var timeUp = document.getElementById("timeUp");


function openTimeUp() {
    timeUp.style.display = "block";
}

// When the user clicks on "I'm ready", close the modal
function closeTimeUp() {
    timeUp.style.display = "none";
    let next = toNextTask();
        if (next) {
            showCurrentTask();      // update task name in HTML
            startCount(next.minutes); // start new countdown
        }
    return;
}


//===========Modal to quit============

// Get the modal
var modal = document.getElementById("quitConfirm");

// Get the button that opens the modal
var btn = document.getElementById("quitBtn");

// When the user clicks the button, open the modal 
btn.onclick = function () {
    modal.style.display = "block";
}

// When the user clicks on "Continue", close the modal
function closeModal() {
    // alert("hi");
    // console.log("after alert");
    modal.style.display = "none";
}

function quitPractice() {
    window.location.href = "../index.html";
}

// When the user clicks anywhere outside of the modal, close it
// window.onclick = function (event) {
//     if (event.target == modal) {
//         modal.style.display = "none";
//     }
// }
