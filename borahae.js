
const audio = document.getElementById("islandAudio");
const playButton = document.getElementById("playButton");
const musicStatus = document.getElementById("musicStatus");

playButton.addEventListener("click", function() {

    if (audio.paused) {
        audio.play();
        playButton.textContent = "⏸ pause";
        musicStatus.textContent = "now playing ♡";
    } else {
        audio.pause();
        playButton.textContent = "▶ play";
        musicStatus.textContent = "paused";
    }

});

// RESIDENT SELECTION

const residentButtons = document.querySelectorAll(".resident-button");

residentButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        button.classList.toggle("is-selected");

        const isSelected = button.classList.contains("is-selected");

        button.setAttribute("aria-pressed", isSelected);

    });

});