// STORE ALL SONGS AND ALBUMS

let allSongs = [];
let allAlbums = [];


// FETCH SONGS

fetch("Home.aspx/GetSongs", {
    method: "POST",
    headers: {
        "Content-Type": "application/json; charset=utf-8"
    },
    body: "{}"
})
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch songs.");
        }

        return response.json();
    })
    .then(data => {

        allSongs = data.d || [];

        songCollection = allSongs;

        console.log("Songs:", allSongs);

        showSongs(allSongs);

        if (songCollection.length > 0) {
            loadSong(0);
        }

    })
    .catch(error => {
        console.error("Song loading error:", error);
    });


// FETCH ALBUMS

fetch("Home.aspx/GetAlbums", {
    method: "POST",
    headers: {
        "Content-Type": "application/json; charset=utf-8"
    },
    body: "{}"
})
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch albums.");
        }

        return response.json();
    })
    .then(data => {

        allAlbums = data.d || [];

        console.log("Albums:", allAlbums);

        showAlbums(allAlbums);

    })
    .catch(error => {
        console.error("Album loading error:", error);
    });


// INITIALIZE PAGE EVENTS

document.addEventListener("DOMContentLoaded", function () {

    // SEARCH FUNCTIONALITY

    const searchInput = document.querySelector("#searchInput");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.toLowerCase().trim();

            // FILTER SONGS

            const filteredSongs = allSongs.filter(song => {

                const title = String(song.SongTitle || "").toLowerCase();
                const artist = String(song.ArtistName || "").toLowerCase();
                const album = String(song.AlbumName || "").toLowerCase();

                return title.includes(searchText) ||
                    artist.includes(searchText) ||
                    album.includes(searchText);

            });


            // FILTER ALBUMS

            const filteredAlbums = allAlbums.filter(album => {

                const albumName = String(album.AlbumName || "").toLowerCase();
                const releaseYear = String(album.ReleaseYear || "");

                return albumName.includes(searchText) ||
                    releaseYear.includes(searchText);

            });


            // DISPLAY RESULTS

            showSongs(filteredSongs);

            showAlbums(filteredAlbums);

        });

    }


    // SONG PLAY BUTTON

    const songContainer = document.querySelector("#songContainer");

    songContainer.addEventListener("click", function (event) {

        const button = event.target.closest(".play-song-btn");

        if (!button) {
            return;
        }

        const songIndex = songCollection.findIndex(song =>
            song.SongId == button.dataset.songId
        );

        if (songIndex === -1) {
            return;
        }

        if (currentSong === songIndex && !audio.paused) {
            pauseSong();
        }
        else {
            loadSong(songIndex);
            playSong();
        }

    });


    // ALBUM NAVIGATION

    const albumContainer = document.querySelector("#albumContainer");

    albumContainer.addEventListener("click", function (event) {

        const button = event.target.closest(".view-album-btn");

        if (!button) {
            return;
        }

        const albumId = button.dataset.albumId;

        window.location.href = "AlbumDetails.aspx?id=" + albumId;

    });


    // UPDATE PLAY BUTTONS

    audio.addEventListener("play", updatePlayButtons);

    audio.addEventListener("pause", updatePlayButtons);

});


// SHOW SONGS

function showSongs(songs) {

    let htmlData = "";

    if (songs.length === 0) {

        document.querySelector("#songContainer").innerHTML = `
            <p class="text-secondary">No songs found.</p>
        `;

        return;
    }

    songs.forEach(song => {

        htmlData += `
            <div class="col-md-3 mb-4">

                <div class="card bg-dark text-white h-100">

                    <div class="card-body">

                        <h5 class="card-title">
                            ${song.SongTitle}
                        </h5>

                        <p class="card-text text-secondary">
                            ${song.ArtistName}
                        </p>

                        <p class="small text-secondary">
                            ${song.AlbumName}
                        </p>

                        <button class="btn play-song-btn"
                            type="button"
                            data-song-id="${song.SongId}">

                            <i class="fa-solid fa-play play-icon"></i> Play

                        </button>

                    </div>

                </div>

            </div>
        `;

    });

    document.querySelector("#songContainer").innerHTML = htmlData;

    updatePlayButtons();

}


// SHOW ALBUMS

function showAlbums(albums) {

    let htmlData = "";

    if (albums.length === 0) {

        document.querySelector("#albumContainer").innerHTML = `
            <p class="text-secondary">No albums found.</p>
        `;

        return;
    }

    albums.forEach(album => {

        htmlData += `
            <div class="col-md-3 mb-4">

                <div class="card bg-dark text-white h-100">

                    <div class="card-body">

                        <h5 class="card-title">
                            ${album.AlbumName}
                        </h5>

                        <p class="text-secondary">
                            ${album.ReleaseYear || ""}
                        </p>

                        <button class="btn view-album-btn"
                            type="button"
                            data-album-id="${album.AlbumId}">

                            View Album

                        </button>

                    </div>

                </div>

            </div>
        `;

    });

    document.querySelector("#albumContainer").innerHTML = htmlData;

}


// UPDATE PLAY BUTTONS

function updatePlayButtons() {

    const buttons = document.querySelectorAll(".play-song-btn");

    buttons.forEach(button => {

        const songId = Number(button.dataset.songId);

        const activeSong = songCollection[currentSong];

        if (activeSong && activeSong.SongId === songId && !audio.paused) {

            button.innerHTML = '<i class="fa-solid fa-pause play-icon"></i> Pause';

        }
        else {

            button.innerHTML = '<i class="fa-solid fa-play play-icon"></i> Play';

        }

    });

}