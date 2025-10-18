//setting up a timer that counts down from a specified number of seconds
// HTML: Add this to your HTML file
// <div id="timer">03:00</div>
// <button id="startButton">Start Game</button>

let timerInterval;

function startTimer(duration, display) {
    let timer = duration, minutes, seconds;

    timerInterval = setInterval(() => {
        minutes = Math.floor(timer / 60);
        seconds = timer % 60;

        // Format time as MM:SS
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = `${minutes}:${seconds}`;

        if (--timer < 0) {
            clearInterval(timerInterval);
            alert("Time's up!");
        }
    }, 1000);
}

document.getElementById("startButton").addEventListener("click", () => {
    const display = document.getElementById("timerDisplay");
    const threeMinutes = 3 * 60; // 3 minutes in seconds
    startTimer(threeMinutes, display);
});
