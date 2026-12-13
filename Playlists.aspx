<%@ Page Title="" Language="C#" MasterPageFile="~/Site1.Master" AutoEventWireup="true" CodeBehind="Playlists.aspx.cs" Inherits="SoundFlow.Playlists" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">

   <script src="Scripts/Playlists.js"></script>

</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">

<div class="container mt-5 mb-5">

    <div class="d-flex justify-content-between align-items-center mb-4">

        <h2 class="text-white fw-bold">Your Playlists</h2>

        <asp:Button ID="btnCreatePlaylist" runat="server"
            Text="+ Create Playlist"
            CssClass="btn"
            ClientIDMode="Static"
            OnClientClick="return false;"/>
         <%--OnClick="btnCreatePlaylist_Click"--%>
    </div>

    <div class="row" id="playlistContainer">

        <!-- JavaScript will display playlists here -->

    </div>

    <div class="modal fade" id="createPlaylistModal" tabindex="-1">

    <div class="modal-dialog modal-dialog-centered">

        <div class="modal-content bg-dark text-white">

            <div class="modal-header border-secondary">
                <h5 class="modal-title">Create Playlist</h5>

                <button type="button" class="btn-close btn-close-white"
                    data-bs-dismiss="modal">
                </button>
            </div>

            <div class="modal-body">

                <label class="form-label">Playlist Name</label>

                <input type="text" id="txtPlaylistName"
                    class="form-control"
                    placeholder="Enter playlist name">

                <p id="playlistMessage" class="text-danger mt-2"></p>

            </div>

            <div class="modal-footer border-secondary">

                <button type="button" class="btn"
                    data-bs-dismiss="modal">
                    Cancel
                </button>

                <button type="button" class="btn"
                    id="btnSavePlaylist">
                    Create
                </button>

            </div>

        </div>

    </div>

</div>

</div>

</asp:Content>