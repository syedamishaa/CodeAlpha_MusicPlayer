// playlist toggle
const menu = document.querySelector(".fa-bars");
const closeBtn = document.querySelector(".fa-times");
const playlistMenu = document.querySelector(".music-playlist");

menu.addEventListener("click", () => {
    playlistMenu.classList.add("show");
});

closeBtn.addEventListener("click", () => {
    playlistMenu.classList.remove("show");
});

// element
const play = document.querySelector(".play");
const previous = document.querySelector(".prev");
const next = document.querySelector(".next");

const trackImage = document.querySelector(".track-image");
const title = document.querySelector(".title");
const artist = document.querySelector(".artist");

const currentTime = document.querySelector(".current-time");
const durationTime = document.querySelector(".duration-time");

const slider = document.querySelector(".duration-slider");

const showVolume = document.querySelector("#show-volume");
const currentVolume = document.querySelector("#volume");
const volumeIcon = document.querySelector("#volume-icon");

const autoPlayBtn = document.querySelector(".play-all");

const playlistDiv = document.querySelector(".playlist-div");

const track = document.getElementById("audio");


// variables
let timer;
let autoplay = false;
let indexTrack = 0;
let songIsPlaying = false;
let lastVolume = 50;

// event listner
play.addEventListener("click", justPlay);
previous.addEventListener("click", prevSong);
next.addEventListener("click", nextSong);

currentVolume.addEventListener("input", changeVolume);
volumeIcon.addEventListener("click", muteSound);

slider.addEventListener("change", updateSlider);

autoPlayBtn.addEventListener("click", autoPlayToggle);

track.addEventListener("ended", () => {

    if (autoplay) {
        nextSong();
    } else {
        play.innerHTML = '<i class="fas fa-play"></i>';
        songIsPlaying = false;
    }

});

// track load

function loadTrack(index) {

    clearInterval(timer);

    track.src = tracklist[index].path;

    trackImage.src = tracklist[index].image;

    title.innerHTML = tracklist[index].name;

    artist.innerHTML = tracklist[index].singer;

    track.load();

    timer = setInterval(() => {

        updateTrackDuration();

        updateSongTimer();

    }, 1000);

}

// play
function justPlay() {

    if (songIsPlaying) {
        pauseSong();
    } else {
        playSong();
    }

}

function playSong() {

    track.play();
    songIsPlaying = true;
    play.innerHTML = '<i class="fas fa-pause"></i>';

}

// pause
function pauseSong() {

    track.pause();
    songIsPlaying = false;
    play.innerHTML = '<i class="fas fa-play"></i>';

}

// pause
function nextSong() {

    indexTrack++;

    if (indexTrack >= tracklist.length) {
        indexTrack = 0;
    }

    loadTrack(indexTrack);
    playSong();

}

// prev
function prevSong() {

    indexTrack--;

    if (indexTrack < 0) {
        indexTrack = tracklist.length - 1;
    }

    loadTrack(indexTrack);
    playSong();

}


// change
function changeVolume() {

    track.volume = currentVolume.value / 100;
    showVolume.innerHTML = currentVolume.value;

    if (currentVolume.value > 0) {
        lastVolume = currentVolume.value;
        volumeIcon.classList.remove("fa-volume-mute");
        volumeIcon.classList.add("fa-volume-up");
    }

}

// mute
function muteSound() {

    if (track.volume > 0) {

        lastVolume = currentVolume.value;

        track.volume = 0;
        currentVolume.value = 0;
        showVolume.innerHTML = 0;

        volumeIcon.classList.remove("fa-volume-up");
        volumeIcon.classList.add("fa-volume-mute");

    } else {

        track.volume = lastVolume / 100;
        currentVolume.value = lastVolume;
        showVolume.innerHTML = lastVolume;

        volumeIcon.classList.remove("fa-volume-mute");
        volumeIcon.classList.add("fa-volume-up");

    }

}

// autoplay
function autoPlayToggle() {

    autoplay = !autoplay;

    if (autoplay) {

        autoPlayBtn.style.background = "#db6400";
        autoPlayBtn.innerHTML = 'Auto Play On <i class="fa-solid fa-arrows-spin"></i>';

    } else {
        autoPlayBtn.style.background = "#ff4081";
        autoPlayBtn.innerHTML = 'Play All <i class="fa-solid fa-arrows-spin"></i>';

    }

}

// duraion set
function updateTrackDuration() {

    if (!isNaN(track.duration)) {

        let position = (track.currentTime / track.duration) * 100;

        slider.value = position;

    }

}

// slider set
function updateSlider() {

    if (!isNaN(track.duration)) {

        track.currentTime = track.duration * (slider.value / 100);

    }
}

// timer
function updateSongTimer() {

    if (!isNaN(track.duration)) {

        let currentMin = Math.floor(track.currentTime / 60);
        let currentSec = Math.floor(track.currentTime % 60);

        let durationMin = Math.floor(track.duration / 60);
        let durationSec = Math.floor(track.duration % 60);

        if (currentSec < 10) currentSec = "0" + currentSec;
        if (durationSec < 10) durationSec = "0" + durationSec;

        currentTime.innerHTML = currentMin + ":" + currentSec;
        durationTime.innerHTML = durationMin + ":" + durationSec;

    }

}

// playlist load
function loadPlaylist() {

    playlistDiv.innerHTML = "";

    tracklist.forEach((song, index) => {

        const playlistItem = document.createElement("div");
        playlistItem.className = "playlist";

        playlistItem.innerHTML = `
            <span class="song-index">${index + 1}</span>
            <p class="single-song">${song.name}</p>
        `;

        playlistItem.addEventListener("click", () => {
            indexTrack = index;
            loadTrack(indexTrack);
            playSong();
            playlistMenu.classList.remove("show");
        });

        playlistDiv.appendChild(playlistItem);

    });

}

// calling
loadTrack(indexTrack);
loadPlaylist();
changeVolume();

