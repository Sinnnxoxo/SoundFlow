const urlParams = new URLSearchParams(window.location.search);

const albumId = urlParams.get("id");

console.log("Selected Album ID:", albumId);


fetch("AlbumDetails.aspx/GetAlbumDetails", {
    method: "POST",
    headers: {
        "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify({
        albumId: Number(albumId)
    })
})
    .then(response => response.json())
    .then(data => {

        const album = data.d;

        document.querySelector("#albumName").textContent = album.AlbumName;

        document.querySelector("#albumYear").textContent = album.ReleaseYear;

    })
    .catch(error => {
        console.log(error);
    });



fetch("AlbumDetails.aspx/GetAlbumSongs", {
    method: "POST",
    headers: {
        "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify({
        albumId: Number(albumId)
    })
})
    .then(response => response.json())
    .then(data => {

        const songs = data.d;

        songCollection = songs;

        showAlbumSongs(songs);

    })
    .catch(error => {
        console.log(error);
    });



function showAlbumSongs(songs) {

    let htmlData = "";

    songs.forEach((song, index) => {

        htmlData += `
            <div class="d-flex align-items-center p-3 rounded album-song-row">

                <div class="text-secondary me-4">
                    ${index + 1}
                </div>

                <div class="flex-grow-1">

                <div class="text-white fw-semibold song-title">
                        ${song.SongTitle}
                 </div>

                    <div class="text-secondary small">
                        ${song.ArtistName}
                    </div>

                </div>

                <button class="btn play-album-song-btn"
                    type="button"
                    data-song-id="${song.SongId}">

                    <i class="fa-solid fa-play"></i>

                </button>

            </div>
        `;

    });

    document.querySelector("#albumSongContainer").innerHTML = htmlData;

}

function updateAlbumSongButtons() {

    console.log("Update function called", currentSong, audio.paused);

    const buttons = document.querySelectorAll(".play-album-song-btn");

    buttons.forEach(button => {

        const songId = Number(button.dataset.songId);

        const activeSong = songCollection[currentSong];

        if (activeSong && activeSong.SongId === songId) {

            button.closest(".album-song-row").classList.add("active");

            if (!audio.paused) {
                button.innerHTML = '<i class="fa-solid fa-pause"></i>';
            } else {
                button.innerHTML = '<i class="fa-solid fa-play"></i>';
            }

        } else {

            button.closest(".album-song-row").classList.remove("active");

            button.innerHTML = '<i class="fa-solid fa-play"></i>';

        }

    });

}


document.addEventListener("DOMContentLoaded", function () {

    const albumSongContainer = document.querySelector("#albumSongContainer");

    albumSongContainer.addEventListener("click", function (event) {

        const button = event.target.closest(".play-album-song-btn");

        if (!button) {
            return;
        }

        const songId = Number(button.dataset.songId);

        const songIndex = songCollection.findIndex(song =>
            song.SongId === songId
        );

        if (songIndex === -1) {
            return;
        }

        if (currentSong === songIndex && !audio.paused) {
            pauseSong();
        } else {
            loadSong(songIndex);
            playSong();
        }

    });

    console.log("Album page DOM loaded");

    audio.addEventListener("play", updateAlbumSongButtons);

    audio.addEventListener("pause", updateAlbumSongButtons);

    console.log("Audio event listeners registered");

});