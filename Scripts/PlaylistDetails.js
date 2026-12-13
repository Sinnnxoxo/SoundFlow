let currentPlaylistId = 0;


// PAGE INITIALIZATION
document.addEventListener("DOMContentLoaded", function () {

    const urlParams = new URLSearchParams(window.location.search);

    currentPlaylistId = Number(urlParams.get("id"));

    if (!currentPlaylistId) {
        document.querySelector("#playlistName").textContent = "Playlist not found";
        return;
    }


    // LOAD PLAYLIST DETAILS
    fetch("PlaylistDetails.aspx/GetPlaylistDetails", {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify({
            playlistId: currentPlaylistId
        })
    })
        .then(response => response.json())
        .then(data => {

            const playlist = data.d;

            if (playlist == null) {
                document.querySelector("#playlistName").textContent = "Playlist not found";
                return;
            }

            document.querySelector("#playlistName").textContent = playlist.PlaylistName;

            loadPlaylistSongs(currentPlaylistId);

        })
        .catch(error => {
            console.log(error);
        });


    // OPEN ADD SONGS MODAL
    document.querySelector("#btnAddSongs").addEventListener("click", function () {

        const modal = new bootstrap.Modal(
            document.querySelector("#addSongsModal")
        );

        modal.show();

        loadAvailableSongs();

    });


    // ADD SONG TO PLAYLIST
    document.querySelector("#availableSongsContainer").addEventListener("click", function (event) {

        const button = event.target.closest(".add-song-btn");

        if (!button) {
            return;
        }

        const songId = Number(button.dataset.songId);

        fetch("PlaylistDetails.aspx/AddSongToPlaylist", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify({
                playlistId: currentPlaylistId,
                songId: songId
            })
        })
            .then(response => response.json())
            .then(data => {

                if (data.d === "Success") {

                    button.textContent = "Added";
                    button.disabled = true;

                    loadPlaylistSongs(currentPlaylistId);

                }
                else {

                    alert(data.d);

                }

            })
            .catch(error => {
                console.log(error);
            });

    });


    // PLAY AND REMOVE PLAYLIST SONGS
    const playlistSongContainer = document.querySelector("#playlistSongContainer");

    playlistSongContainer.addEventListener("click", function (event) {

        // REMOVE SONG
        const removeButton = event.target.closest(".remove-playlist-song-btn");

        if (removeButton) {

            const songId = Number(removeButton.dataset.songId);

            removeSongFromPlaylist(songId);

            return;
        }


        // PLAY SONG
        const playButton = event.target.closest(".play-playlist-song-btn");

        if (!playButton) {
            return;
        }

        const songId = Number(playButton.dataset.songId);

        const songIndex = songCollection.findIndex(song =>
            song.SongId === songId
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

    // DELETE PLAYLIST
    document.querySelector("#btnDeletePlaylist").addEventListener("click", function () {

        const confirmDelete = confirm(
            "Are you sure you want to delete this playlist? This action cannot be undone."
        );

        if (!confirmDelete) {
            return;
        }

        fetch("PlaylistDetails.aspx/DeletePlaylist", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify({
                playlistId: currentPlaylistId
            })
        })
            .then(response => response.json())
            .then(data => {

                if (data.d === "Success") {

                    alert("Playlist deleted successfully!");

                    window.location.href = "Playlists.aspx";

                }
                else {

                    alert(data.d);

                }

            })
            .catch(error => {
                console.log(error);
            });

    });


    // UPDATE PLAY/PAUSE BUTTONS
    audio.addEventListener("play", updatePlaylistSongButtons);

    audio.addEventListener("pause", updatePlaylistSongButtons);

});



// LOAD PLAYLIST SONGS
function loadPlaylistSongs(playlistId) {

    fetch("PlaylistDetails.aspx/GetPlaylistSongs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify({
            playlistId: Number(playlistId)
        })
    })
        .then(response => response.json())
        .then(data => {

            const songs = data.d;

            songCollection = songs;

            showPlaylistSongs(songs);

            updatePlaylistSongButtons();

        })
        .catch(error => {
            console.log(error);
        });

}



// DISPLAY PLAYLIST SONGS
function showPlaylistSongs(songs) {

    const container = document.querySelector("#playlistSongContainer");

    if (songs == null || songs.length === 0) {

        container.innerHTML = `
            <p class="text-secondary">
                This playlist is empty. Click Add Songs to get started!
            </p>
        `;

        return;
    }

    let htmlData = "";

    songs.forEach((song, index) => {

        htmlData += `
            <div class="d-flex align-items-center p-3 rounded playlist-song-row">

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

                <button class="btn play-playlist-song-btn"
                    type="button"
                    data-song-id="${song.SongId}">

                    <i class="fa-solid fa-play"></i>

                </button>

                <button class="btn btn-outline-danger ms-2 remove-playlist-song-btn"
                    type="button"
                    data-song-id="${song.SongId}"
                    title="Remove song">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>
        `;

    });

    container.innerHTML = htmlData;

}



// UPDATE PLAY/PAUSE BUTTONS AND ACTIVE ROW
function updatePlaylistSongButtons() {

    const buttons = document.querySelectorAll(".play-playlist-song-btn");

    buttons.forEach(button => {

        const songId = Number(button.dataset.songId);

        const activeSong = songCollection[currentSong];

        if (activeSong && activeSong.SongId === songId) {

            button.closest(".playlist-song-row").classList.add("active");

            if (!audio.paused) {
                button.innerHTML = '<i class="fa-solid fa-pause"></i>';
            }
            else {
                button.innerHTML = '<i class="fa-solid fa-play"></i>';
            }

        }
        else {

            button.closest(".playlist-song-row").classList.remove("active");

            button.innerHTML = '<i class="fa-solid fa-play"></i>';

        }

    });

}



// REMOVE SONG FROM PLAYLIST
function removeSongFromPlaylist(songId) {

    const confirmRemove = confirm(
        "Are you sure you want to remove this song from your playlist?"
    );

    if (!confirmRemove) {
        return;
    }


    // Find the song's current index
    const removedIndex = songCollection.findIndex(song =>
        song.SongId === songId
    );


    // Check whether this is the currently selected song
    const activeSong = songCollection[currentSong];

    const isCurrentlyPlaying = activeSong && activeSong.SongId === songId;


    fetch("PlaylistDetails.aspx/RemoveSongFromPlaylist", {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify({
            playlistId: currentPlaylistId,
            songId: songId
        })
    })
        .then(response => response.json())
        .then(data => {

            if (data.d === "Success") {

                // Stop playback if the removed song is selected
                if (isCurrentlyPlaying) {

                    audio.pause();

                    audio.removeAttribute("src");

                    audio.load();

                    currentSong = 0;

                }
                else if (removedIndex !== -1 && removedIndex < currentSong) {

                    currentSong--;

                }

                // Refresh playlist
                loadPlaylistSongs(currentPlaylistId);

            }
            else {

                alert(data.d);

            }

        })
        .catch(error => {
            console.log(error);
        });

}



// LOAD AVAILABLE SONGS
function loadAvailableSongs() {

    fetch("PlaylistDetails.aspx/GetAvailableSongs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: "{}"
    })
        .then(response => response.json())
        .then(data => {

            const songs = data.d;

            console.log("Available Songs:", songs);

            showAvailableSongs(songs);

        })
        .catch(error => {
            console.log(error);
        });

}



// DISPLAY AVAILABLE SONGS
function showAvailableSongs(songs) {

    let htmlData = "";

    songs.forEach(song => {

        htmlData += `
            <div class="d-flex justify-content-between align-items-center 
                        border-bottom border-secondary py-3">

                <div>

                    <h6 class="text-white mb-1">
                        ${song.SongTitle}
                    </h6>

                    <small class="text-secondary">
                        ${song.ArtistName} • ${song.AlbumName}
                    </small>

                </div>

                <button type="button"
                    class="btn btn-sm add-song-btn"
                    data-song-id="${song.SongId}">

                    Add

                </button>

            </div>
        `;

    });

    document.querySelector("#availableSongsContainer").innerHTML = htmlData;

}