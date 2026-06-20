const audio = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const progressBar = document.getElementById("progressBar");
const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");
const volumeSlider = document.getElementById("volumeSlider");

const trackImage = document.getElementById("trackImage");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");

// Convert seconds to mm:ss
function formatTime(sec) {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
}

// Handle play/pause
playPauseBtn.addEventListener("click", () => {
    if (audio.src === "") return;
    if (audio.paused) {
        audio.play();
        playPauseBtn.textContent = "⏸";
    } else {
        audio.pause();
        playPauseBtn.textContent = "▶";
    }
});

// Handle song clicks
document.querySelectorAll(".song-card").forEach(card => {
    card.addEventListener("click", () => {
        const title = card.querySelector(".song-title").innerText;
        const artist = card.querySelector(".artist-name").innerText;
        const imgSrc = card.querySelector("img").getAttribute("src");
        const songName = imgSrc.split("/").pop().replace(".jpeg", "").replaceAll(" ", "_"); // Match your .mp3 file

        audio.src = `songs/${songName}.mp3`;
        trackImage.src = imgSrc;
        trackTitle.textContent = title;
        trackArtist.textContent = artist;

        audio.play();
        playPauseBtn.textContent = "⏸";
    });
});

// Update progress bar and time
audio.addEventListener("timeupdate", () => {
    progressBar.value = (audio.currentTime / audio.duration) * 100 || 0;
    currentTimeText.textContent = formatTime(audio.currentTime);
    durationText.textContent = formatTime(audio.duration || 0);
});

progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

// Volume control
volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;
});


let songCards = Array.from(document.querySelectorAll(".song-card"));
let currentSongIndex = -1;

function playSong(index) {
    const card = songCards[index];
    if (!card) return;

    const title = card.querySelector(".song-title").innerText;
    const artist = card.querySelector(".artist-name").innerText;
    const imgSrc = card.querySelector("img").getAttribute("src");
    const songName = imgSrc.split("/").pop().replace(".jpeg", "").replaceAll(" ", "_");

    audio.src = `songs/${songName}.mp3`;
    trackImage.src = imgSrc;
    trackTitle.textContent = title;
    trackArtist.textContent = artist;

    audio.play();
    playPauseBtn.textContent = "⏸";
    currentSongIndex = index;
}

// On card click
songCards.forEach((card, index) => {
    card.addEventListener("click", () => playSong(index));
});

// Next / Previous
document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentSongIndex < songCards.length - 1) {
        playSong(currentSongIndex + 1);
    }
});

document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentSongIndex > 0) {
        playSong(currentSongIndex - 1);
    }
});