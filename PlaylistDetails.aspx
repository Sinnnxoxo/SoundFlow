<%@ Page Title="Playlist Details" Language="C#" MasterPageFile="~/Site1.Master" AutoEventWireup="true" CodeBehind="PlaylistDetails.aspx.cs" Inherits="SoundFlow.PlaylistDetails" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <script src="Scripts/PlaylistDetails.js"></script>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">

    <div class="container mt-5 mb-5">

        <!-- Playlist Header -->
        <div class="d-flex align-items-center justify-content-between mb-5">

            <div>
                <p class="text-secondary mb-1">Playlist</p>
                <h1 class="text-white fw-bold" id="playlistName">Playlist Name</h1>
            </div>

            <div class="d-flex gap-2">

                <button type="button" class="btn" id="btnAddSongs">
                    <i class="fa-solid fa-plus"></i> Add Songs
                </button>

                <button type="button" class="btn btn-outline-danger" id="btnDeletePlaylist">
                    <i class="fa-solid fa-trash"></i> Delete Playlist
                </button>

            </div>

        </div>

        <!-- Playlist Songs -->
        <h3 class="text-white mb-4">Songs</h3>

        <div id="playlistSongContainer">
            <!-- JavaScript will insert songs here -->
        </div>

    </div>


    <!-- Add Songs Modal -->
    <div class="modal fade" id="addSongsModal" tabindex="-1">

        <div class="modal-dialog modal-lg modal-dialog-centered">

            <div class="modal-content bg-dark text-white">

                <div class="modal-header border-secondary">

                    <h5 class="modal-title">Add Songs to Playlist</h5>

                    <button type="button" class="btn-close btn-close-white"
                        data-bs-dismiss="modal"></button>

                </div>

                <div class="modal-body">

                    <div id="availableSongsContainer">
                        <!-- JavaScript will display available songs here -->
                    </div>

                </div>

            </div>

        </div>

    </div>

</asp:Content>