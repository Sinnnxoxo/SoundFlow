const audio = document.getElementById("audioPlayer");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");

const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");



let currentSong = 0;

let songCollection = [];

// LOAD SONG

function loadSong(index) {

    currentSong = index;

    audio.src = songCollection[currentSong].AudioPath;

    songTitle.textContent = songCollection[currentSong].SongTitle;
    artistName.textContent = songCollection[currentSong].ArtistName;

}


// PLAY SONG

function playSong() {

    audio.play();

    //playBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';

}


// PAUSE SONG

function pauseSong() {

    audio.pause();

    //playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';

}


// PLAY / PAUSE BUTTON

playBtn.addEventListener("click", function () {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// NEXT SONG

nextBtn.addEventListener("click", function () {

    currentSong++;

    if (currentSong >= songCollection.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();

});


// PREVIOUS SONG

prevBtn.addEventListener("click", function () {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songCollection.length - 1;
    }

    loadSong(currentSong);
    playSong();

});


// AUTOMATICALLY PLAY NEXT SONG

audio.addEventListener("ended", function () {

    nextBtn.click();

});


// UPDATE PROGRESS

audio.addEventListener("timeupdate", function () {

    if (audio.duration) {

        let progress = (audio.currentTime / audio.duration) * 100;

        progressBar.value = progress;

        currentTime.textContent = formatTime(audio.currentTime);

    }

});


// LOAD DURATION

audio.addEventListener("loadedmetadata", function () {

    duration.textContent = formatTime(audio.duration);

});


// SEEK SONG

progressBar.addEventListener("input", function () {

    if (audio.duration) {

        audio.currentTime =
            (progressBar.value / 100) * audio.duration;

    }

});


// VOLUME CONTROL

volumeBar.addEventListener("input", function () {

    audio.volume = volumeBar.value;

});


// TIME FORMAT

function formatTime(seconds) {

    let min = Math.floor(seconds / 60);

    let sec = Math.floor(seconds % 60);

    return min + ":" + (sec < 10 ? "0" : "") + sec;

}


// SHUFFLE

document.getElementById("shuffleBtn").addEventListener("click", function () {

    let randomSong;

    do {
        randomSong = Math.floor(Math.random() * songCollection.length);
    }
    while (songCollection.length > 1 && randomSong === currentSong);

    loadSong(randomSong);
    playSong();

});


// REPEAT

let repeat = false;

document.getElementById("repeatBtn").addEventListener("click", function () {

    repeat = !repeat;

    audio.loop = repeat;

    this.style.color = repeat ? "#a78bfa" : "#aaa";

});


// INITIALIZE

audio.volume = 0.7;

// Automatically update the Play/Pause button

audio.addEventListener("play", function () {
    playBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
});

audio.addEventListener("pause", function () {
    playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
});