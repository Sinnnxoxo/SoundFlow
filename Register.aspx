<%@ Page Title="Register" Language="C#" MasterPageFile="~/Site1.Master" AutoEventWireup="true" CodeBehind="Register.aspx.cs" Inherits="SoundFlow.Register" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">

<div class="container mt-5 mb-5">
    <div class="row justify-content-center">
        <div class="col-md-5">

            <div class="card bg-dark text-white p-4">

                <h2 class="text-center mb-4">Create Account</h2>

                <div class="mb-3">
                    <label class="form-label">Username</label>
                    <asp:TextBox ID="txtUsername" runat="server"
                        CssClass="form-control"
                        placeholder="Enter your username">
                    </asp:TextBox>
                </div>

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

                <div class="mb-3">
                    <label class="form-label">Confirm Password</label>
                    <asp:TextBox ID="txtConfirmPassword" runat="server"
                        TextMode="Password"
                        CssClass="form-control"
                        placeholder="Confirm your password">
                    </asp:TextBox>
                </div>

                <asp:Label ID="lblMessage" runat="server"
                    CssClass="text-danger mb-3">
                </asp:Label>

                <asp:Button ID="btnRegister" runat="server"
                    Text="Register"
                    CssClass="btn w-100"
                    OnClick="btnRegister_Click" />

                <p class="text-center mt-3 mb-0">
                    Already have an account?
                    <a href="Login.aspx" class="text-decoration-none">
                        Login
                    </a>
                </p>

            </div>

        </div>
    </div>
</div>

</asp:Content>