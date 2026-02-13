const song = document.getElementById("song");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progressContainer");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const repeatBtn = document.getElementById("repeat");

// Play / Pause
playBtn.addEventListener("click", () => {
    if (song.paused) {
        song.play();
        playBtn.textContent = "⏸";
    } else {
        song.pause();
        playBtn.textContent = "▶";
    }
});

// Update Progress
song.addEventListener("timeupdate", () => {
    const { duration, currentTime } = song;
    const percent = (currentTime / duration) * 100;
    progress.style.width = percent + "%";

    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
    };

    currentTimeEl.textContent = formatTime(currentTime);
});

// Set duration on load
song.addEventListener("loadedmetadata", () => {
    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
    };
    durationEl.textContent = formatTime(song.duration);
});

// Click on progress bar
progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = song.duration;
    song.currentTime = (clickX / width) * duration;
});

// Repeat toggle
repeatBtn.addEventListener("click", () => {
    song.loop = !song.loop;
    repeatBtn.style.color = song.loop ? "#ff4e6a" : "black";
});
