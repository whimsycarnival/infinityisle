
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
