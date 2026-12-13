<%@ Page Title="Login" Language="C#" MasterPageFile="~/Site1.Master" AutoEventWireup="true" CodeBehind="Login.aspx.cs" Inherits="SoundFlow.Login" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">

<div class="container mt-5 mb-5">
    <div class="row justify-content-center">
        <div class="col-md-5">

            <div class="card bg-dark text-white p-4">

                <h2 class="text-center mb-4">Welcome Back</h2>

                <div class="mb-3">
                    <label class="form-label">Email</label>
                    <asp:TextBox ID="txtEmail" runat="server"
                        TextMode="Email"
                        CssClass="form-control"
                        placeholder="Enter your email">
                    </asp:TextBox>
                </div>

                <div class="mb-3">
                    <label class="form-label">Password</label>
                    <asp:TextBox ID="txtPassword" runat="server"
                        TextMode="Password"
                        CssClass="form-control"
                        placeholder="Enter your password">
                    </asp:TextBox>
                </div>

                <asp:Label ID="lblMessage" runat="server"
                    CssClass="text-danger mb-3">
                </asp:Label>

                <asp:Button ID="btnLogin" runat="server"
                    Text="Login"
                    CssClass="btn w-100"
                    OnClick="btnLogin_Click" />

                <p class="text-center mt-3 mb-0">
                    Don't have an account?
                    <a href="Register.aspx" class="text-decoration-none">
                        Register
                    </a>
                </p>

            </div>

        </div>
    </div>
</div>

</asp:Content>