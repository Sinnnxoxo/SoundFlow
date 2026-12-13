function loadPlaylists() {

    fetch("Playlists.aspx/GetPlaylists", {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: "{}"
    })
        .then(response => response.json())
        .then(data => {

            const playlists = data.d;

            console.log(playlists);

            showPlaylists(playlists);

        })
        .catch(error => {
            console.log(error);
        });

}

loadPlaylists();

function showPlaylists(playlists) {

    let htmlData = "";

    playlists.forEach(playlist => {

        htmlData += `
            <div class="col-md-3 mb-4">

                <div class="card bg-dark text-white h-100">

                    <div class="card-body">

                        <h5 class="card-title">
                            ${playlist.PlaylistName}
                        </h5>

                        <button class="btn view-playlist-btn"
                            type="button"
                            data-playlist-id="${playlist.PlaylistId}">

                            Open Playlist

                        </button>

                    </div>

                </div>

            </div>
        `;
    });

    document.querySelector("#playlistContainer").innerHTML = htmlData;
}

document.addEventListener("DOMContentLoaded", function () {

    // OPEN CREATE PLAYLIST MODAL
    document.querySelector("#btnCreatePlaylist").addEventListener("click", function () {

        const modal = new bootstrap.Modal(
            document.querySelector("#createPlaylistModal")
        );

        modal.show();

    });


    // SAVE PLAYLIST
    document.querySelector("#btnSavePlaylist").addEventListener("click", function () {

        const playlistName = document.querySelector("#txtPlaylistName").value.trim();

        const message = document.querySelector("#playlistMessage");

        if (playlistName === "") {
            message.textContent = "Please enter a playlist name.";
            return;
        }

        fetch("Playlists.aspx/CreatePlaylist", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify({
                playlistName: playlistName
            })
        })
            .then(response => response.json())
            .then(data => {

                if (data.d === "Success") {

                    message.classList.remove("text-danger");
                    message.classList.add("text-success");

                    message.textContent = "Playlist created successfully!";

                    document.querySelector("#txtPlaylistName").value = "";

                    loadPlaylists();

                }
                else {

                    message.classList.remove("text-success");
                    message.classList.add("text-danger");

                    message.textContent = data.d;

                }

            })
            .catch(error => {
                console.log(error);
            });

    });


    // OPEN PLAYLIST
    document.querySelector("#playlistContainer").addEventListener("click", function (event) {

        const button = event.target.closest(".view-playlist-btn");

        if (!button) {
            return;
        }

        const playlistId = button.dataset.playlistId;

        window.location.href = "PlaylistDetails.aspx?id=" + playlistId;

    });

});