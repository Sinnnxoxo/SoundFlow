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
    public partial class Login : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }

        protected void btnLogin_Click(object sender, EventArgs e)
        {
            string email = txtEmail.Text.Trim();
            string password = txtPassword.Text;

            if (email == "" || password == "")
            {
                lblMessage.Text = "Please enter your email and password.";
                return;
            }

            ConnectionCls db = new ConnectionCls();

            string qry = "SELECT * FROM Users WHERE Email = '" + email +
                         "' AND Password = '" + password + "'";

            DataTable dt = db.funDataTable(qry);

            if (dt.Rows.Count > 0)
            {
                Session["UserId"] = dt.Rows[0]["UserId"].ToString();
                Session["UserName"] = dt.Rows[0]["UserName"].ToString();

                Response.Redirect("Home.aspx");
            }
            else
            {
                lblMessage.Text = "Invalid email or password.";
            }
        }
    }
}