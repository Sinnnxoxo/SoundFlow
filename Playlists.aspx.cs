using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

using System.Data;
using System.Data.SqlClient;

using System.Web.Services;
using System.Web.Script.Services;

namespace SoundFlow
{
    public partial class Playlists : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (Session["UserId"] == null)
            {
                Response.Redirect("Login.aspx");
            }
        }

        [WebMethod(EnableSession = true)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static List<PlaylistInfo> GetPlaylists()
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["UserId"]);

            ConnectionCls db = new ConnectionCls();

            string qry = "SELECT PlaylistId, PlaylistName FROM Playlists WHERE UserId = " + userId;

            DataTable dt = db.funDataTable(qry);

            List<PlaylistInfo> playlists = new List<PlaylistInfo>();

            foreach (DataRow row in dt.Rows)
            {
                PlaylistInfo playlist = new PlaylistInfo();

                playlist.PlaylistId = Convert.ToInt32(row["PlaylistId"]);
                playlist.PlaylistName = row["PlaylistName"].ToString();

                playlists.Add(playlist);
            }

            return playlists;
        }

        [WebMethod(EnableSession = true)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string CreatePlaylist(string playlistName)
        {
            if (HttpContext.Current.Session["UserId"] == null)
            {
                return "Please login first.";
            }

            if (string.IsNullOrWhiteSpace(playlistName))
            {
                return "Please enter a playlist name.";
            }

            int userId = Convert.ToInt32(
                HttpContext.Current.Session["UserId"]
            );

            ConnectionCls db = new ConnectionCls();

            string qry = "INSERT INTO Playlists (PlaylistName, UserId) VALUES ('"
                         + playlistName.Trim() + "', "
                         + userId + ")";

            int result = db.funNonQuery(qry);

            if (result > 0)
            {
                return "Success";
            }
            else
            {
                return "Failed to create playlist.";
            }
        }
    }
}