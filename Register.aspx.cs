using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

using System.Data;
using System.Data.SqlClient;

namespace SoundFlow
{
    public partial class Register : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }

        protected void btnRegister_Click(object sender, EventArgs e)
        {
            string username = txtUsername.Text.Trim();
            string email = txtEmail.Text.Trim();
            string password = txtPassword.Text;
            string confirmPassword = txtConfirmPassword.Text;

            // Check empty fields
            if (username == "" || email == "" || password == "" || confirmPassword == "")
            {
                lblMessage.Text = "Please fill in all fields.";
                return;
            }

            // Check password confirmation
            if (password != confirmPassword)
            {
                lblMessage.Text = "Passwords do not match.";
                return;
            }

            ConnectionCls db = new ConnectionCls();

            // Check whether email already exists
            string checkQry = "SELECT COUNT(*) FROM Users WHERE Email = '" + email + "'";

            string result = db.funScalar(checkQry);

            if (result != "0")
            {
                lblMessage.Text = "An account with this email already exists.";
                return;
            }

            // Insert user
            string insertQry = "INSERT INTO Users (UserName, Email, Password) VALUES ('"
                + username + "', '" + email + "', '" + password + "')";

            int i = db.funNonQuery(insertQry);

            if (i > 0)
            {
                lblMessage.CssClass = "text-success mb-3";
                lblMessage.Text = "Registration successful! You can now log in.";
            }
            else
            {
                lblMessage.Text = "Registration failed. Please try again.";
            }
        }

    }
}