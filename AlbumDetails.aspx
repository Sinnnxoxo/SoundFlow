<%@ Page Title="" Language="C#" MasterPageFile="~/Site1.Master" AutoEventWireup="true" CodeBehind="AlbumDetails.aspx.cs" Inherits="SoundFlow.AlbumDetails" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">

    <script src="Scripts/AlbumDetails.js"></script>

</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">

    <div class="container mt-5 mb-5">

        <!-- Album Header -->

        <div class="d-flex align-items-end mb-5">

            <div class="me-4">

                <div style="width: 200px; height: 200px; background: linear-gradient(135deg,#8b5cf6,#4c1d95); border-radius: 10px;">
                </div>

            </div>

            <div>

                <p class="text-secondary mb-1">Album</p>

                <h1 class="text-white fw-bold" id="albumName">Album Name
                </h1>

                <p class="text-secondary" id="albumYear">
                    Release Year
               
                </p>

            </div>

        </div>


        <!-- Album Songs -->

        <h3 class="text-white mb-4">Songs</h3>

        <div id="albumSongContainer" class="mt-3">

            <!-- JavaScript will insert songs here -->

        </div>

    </div>

</asp:Content>
