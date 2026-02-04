// console.log("inside congrats.js");

mins = (localStorage.getItem('numOfMins'));
const months = ["Jan.", "Feb.", "Mar.", "Apr.", "May", 
    "Jun.", "Jul.", "Aug.", "Sep.", "Oct.", "Nov.", "Dec."];

document.getElementById('congrats').innerHTML = "Congratulations! You practiced for " + mins + " minutes!"

//==========Clock and Date===========

// Call the function once when the page loads

let d = new Date();
let day = d.getDate();
let month = months[d.getMonth()];
let year = d.getFullYear();
let fullDate = month + " " + day + ", " + year;

updateClock();

// Update the time every second (1000 milliseconds)
setInterval(updateClock, 1000);

function updateClock() {
    const clockEl = document.getElementById('date_time');
    if (!clockEl) return;   // if clock does not exist

    const now = new Date();
    clockEl.innerHTML = fullDate + " " + now.toLocaleTimeString();
}

function backToHome(){
    window.location.href = "../index.html";
}