
let is24Hour = false;

// Update Digital Clock
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let period = "";

    // 12-hour format
    if (!is24Hour) {

        period = hours >= 12 ? "PM" : "AM";

        hours = hours % 12 || 12;

        document.getElementById("period").textContent = period;

    } else {

        document.getElementById("period").textContent = "24-Hour Format";
    }

    // Add zero before single digits
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    // Display time
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

    // Display day
    const days = [
        "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday", "Saturday"
    ];

    document.getElementById("day").textContent =
        days[now.getDay()];

    // Display date
    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

// Switch time format
document.getElementById("formatBtn").addEventListener("click", function () {

    is24Hour = !is24Hour;

    this.textContent = is24Hour
        ? "Switch to 12-Hour"
        : "Switch to 24-Hour";

    updateClock();
});

// Switch theme
document.getElementById("themeBtn").addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        this.textContent = "🌙 Dark Mode";

    } else {

        this.textContent = "☀️ Light Mode";
    }
});

// Start clock
updateClock();

setInterval(updateClock, 1000);

