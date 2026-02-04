
//=====================

//Indicate we are successfully in <app.js>
// console.log("inside app.js");

// min = total practice time (scales/etudes/repetoire)
// 30 min = 5/10/15 (scales/etudes/repetoire) no break
// 60 min = 10/15/(5 min break) 30 (scales/etudes/repetoire)
// 120 min = 25/30/(10 min break)55 (scales/etudes/repetoire)
// 180 min = 30/40/(10 min break)85/(5 min break)10 (scales/etudes/repetoire/sightreading)

function minTest(min) {
    mins = min;
    // console.log("min is selected as " + mins);

    // document.getElementById("experiment").innerHTML = min;

    //store the number of mins
    localStorage.setItem('numOfMins', min);

    // console.log("working");
    // console.log("mins is " + mins);
    setThisPlan(mins);

    window.location.href = "pages/time-confirmation.html";
}


function setThisPlan(mins) {

    //Testing purpose================
    if (mins == 1) {
        thisPlan = [
            { name: "Scales", minutes: 0.5 },
            { name: "Etudes", minutes: 0.5 },
            { name: "Repertoire", minutes: 0.5 },
            { name: "Break", minutes: 0.5, type: "break" },
        ];
        // console.log("thisPlan is set")

    }
    //================================

    if (mins == 30) {
        thisPlan = [
            { name: "Scales", minutes: 5 },
            { name: "Etudes", minutes: 10 },
            { name: "Repertoire", minutes: 15 }
        ];

    }
    else if (mins == 60) {
        thisPlan = [
            { name: "Scales", minutes: 10 },
            { name: "Etudes", minutes: 15 },
            { name: "Break", minutes: 5, type: "break" },
            { name: "Repertoire", minutes: 30 }
        ];
    }
    else if (mins == 120) {
        thisPlan = [
            { name: "Scales", minutes: 25 },
            { name: "Etudes", minutes: 30 },
            { name: "Break", minutes: 10, type: "break" },
            { name: "Repertoire", minutes: 55 }
        ];
    }
    else if (mins == 180) {
        thisPlan = [
            { name: "Scales", minutes: 35 },
            { name: "Etudes", minutes: 40 },
            { name: "Break", minutes: 10, type: "break" },
            { name: "Repertoire", minutes: 85 },
            { name: "Break", minutes: 5, type: "break" },
            { name: "Sightreading", minutes: 10 },
        ];
    }

    //store the plan in localStorage
    localStorage.setItem('thisPlan', JSON.stringify(thisPlan));
    // console.log("First task is " + thisPlan[1].name + " for " + thisPlan[1].minutes);
}

//=====Show time and date
let d = new Date();
let day = d.getDate();

const months = ["Jan.", "Feb.", "Mar.", "Apr.", "May", 
    "Jun.", "Jul.", "Aug.", "Sep.", "Oct.", "Nov.", "Dec."];
let month = months[d.getMonth()];
let year = d.getFullYear();
let fullDate = month + " " + day + ", " + year;

updateClock();

// Update the time every second (1000 milliseconds)
setInterval(updateClock, 1000);

function updateClock() {
    // console.log("updating clock");
    const clockEl = document.getElementById('date_time');
    if (!clockEl) return;   // if clock does not exist

    const now = new Date();
    clockEl.innerHTML = fullDate + " " + now.toLocaleTimeString();
}
