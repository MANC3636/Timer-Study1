//setting up a timer that counts down from a specified number of seconds
// HTML: Add this to your HTML file
// <div id="timer">03:00</div>
// <button id="startButton">Start Game</button>

let timerInterval;
let mins=(Math.floor(Math.random() * 10) + 1);// Random minutes between 1 and 5


function startTimer(duration, display) {
    let timer = duration, minutes, seconds;// Initialize timer with the duration in seconds

    timerInterval = setInterval(() => {
        minutes = Math.floor(timer / 60);
        seconds = timer % 60;

        // Format time as MM:SS
        //minutes = minutes < 10 ? "0" + minutes : minutes;// Add leading zero if needed
        //seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = `${minutes}:${seconds}`;

        if (--timer < 0) {// When the timer reaches zero
            clearInterval(timerInterval);
            alert("Time's up!");
        }
    }, 1000);
}

document.getElementById("startButton").addEventListener("click", () => {
    const display = document.getElementById("timerDisplay");
    const numMinutes = mins * 60; // x minutes in seconds
    startTimer(numMinutes, display);
});
