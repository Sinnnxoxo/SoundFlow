<%@ Page Title="Home" Language="C#" MasterPageFile="~/Site1.Master"
    AutoEventWireup="true" CodeBehind="Home.aspx.cs"
    Inherits="SoundFlow.Home" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <script src="Scripts/home.js"></script>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">

    <div class="container mt-5">

        <!-- SEARCH BAR -->

        <div class="mb-5">

            <div class="input-group">

                <span class="input-group-text bg-dark text-secondary border-secondary">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </span>

                <input type="text"
                    id="searchInput"
                    class="form-control bg-dark text-white border-secondary"
                    placeholder="Search songs, artists or albums..."
                    autocomplete="off" />

            </div>

        </div>


        <!-- RECENTLY ADDED SONGS -->

        <h2 class="text-white mb-4">Recently Added</h2>

        <div class="row" id="songContainer">

        </div>

    </div>


    <!-- ALBUMS -->

    <div class="container mt-5 mb-5" id="albums">

        <h2 class="text-white mb-4">Albums</h2>

        <div class="row" id="albumContainer">

        </div>

    </div>

</asp:Content>