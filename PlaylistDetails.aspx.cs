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
    public partial class PlaylistDetails : System.Web.UI.Page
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
        public static PlaylistInfo GetPlaylistDetails(int playlistId)
        {
            if (HttpContext.Current.Session["UserId"] == null)
            {
                return null;
            }

            int userId = Convert.ToInt32(
                HttpContext.Current.Session["UserId"]
            );

            ConnectionCls db = new ConnectionCls();

            string qry = "SELECT PlaylistId, PlaylistName FROM Playlists " +
                         "WHERE PlaylistId = " + playlistId +
                         " AND UserId = " + userId;

            DataTable dt = db.funDataTable(qry);

            if (dt.Rows.Count > 0)
            {
                PlaylistInfo playlist = new PlaylistInfo();

                playlist.PlaylistId = Convert.ToInt32(dt.Rows[0]["PlaylistId"]);
                playlist.PlaylistName = dt.Rows[0]["PlaylistName"].ToString();

                return playlist;
            }

            return null;
        }


        [WebMethod(EnableSession = true)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static List<SongInfo> GetPlaylistSongs(int playlistId)
        {
            if (HttpContext.Current.Session["UserId"] == null)
            {
                return null;
            }

            int userId = Convert.ToInt32(
                HttpContext.Current.Session["UserId"]
            );

            ConnectionCls db = new ConnectionCls();

            string qry = "SELECT S.SongId, S.SongTitle, S.AudioPath, " +
                         "A.ArtistName, AL.AlbumName " +
                         "FROM PlaylistSongs PS " +
                         "INNER JOIN Playlists P ON PS.PlaylistId = P.PlaylistId " +
                         "INNER JOIN Songs S ON PS.SongId = S.SongId " +
                         "INNER JOIN SongArtists SA ON S.SongId = SA.SongId " +
                         "INNER JOIN Artists A ON SA.ArtistId = A.ArtistId " +
                         "INNER JOIN Albums AL ON S.AlbumId = AL.AlbumId " +
                         "WHERE PS.PlaylistId = " + playlistId +
                         " AND P.UserId = " + userId +
                         " ORDER BY S.SongId";

            DataTable dt = db.funDataTable(qry);

            Dictionary<int, SongInfo> songDictionary =
                new Dictionary<int, SongInfo>();

            foreach (DataRow row in dt.Rows)
            {
                int songId = Convert.ToInt32(row["SongId"]);
                string artistName = row["ArtistName"].ToString();

                if (songDictionary.ContainsKey(songId))
                {
                    songDictionary[songId].ArtistName += ", " + artistName;
                }
                else
                {
                    SongInfo song = new SongInfo();

                    song.SongId = songId;
                    song.SongTitle = row["SongTitle"].ToString();
                    song.AudioPath = row["AudioPath"].ToString();
                    song.ArtistName = artistName;
                    song.AlbumName = row["AlbumName"].ToString();

                    songDictionary.Add(songId, song);
                }
            }

            return songDictionary.Values.ToList();
        }


        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static List<SongInfo> GetAvailableSongs()
        {
            ConnectionCls db = new ConnectionCls();

            string qry = "SELECT S.SongId, S.SongTitle, S.AudioPath, " +
                         "A.ArtistName, AL.AlbumName " +
                         "FROM Songs S " +
                         "INNER JOIN SongArtists SA ON S.SongId = SA.SongId " +
                         "INNER JOIN Artists A ON SA.ArtistId = A.ArtistId " +
                         "INNER JOIN Albums AL ON S.AlbumId = AL.AlbumId " +
                         "ORDER BY S.SongId";

            DataTable dt = db.funDataTable(qry);

            Dictionary<int, SongInfo> songDictionary =
                new Dictionary<int, SongInfo>();

            foreach (DataRow row in dt.Rows)
            {
                int songId = Convert.ToInt32(row["SongId"]);
                string artistName = row["ArtistName"].ToString();

                if (songDictionary.ContainsKey(songId))
                {
                    songDictionary[songId].ArtistName += ", " + artistName;
                }
                else
                {
                    SongInfo song = new SongInfo();

                    song.SongId = songId;
                    song.SongTitle = row["SongTitle"].ToString();
                    song.AudioPath = row["AudioPath"].ToString();
                    song.ArtistName = artistName;
                    song.AlbumName = row["AlbumName"].ToString();

                    songDictionary.Add(songId, song);
                }
            }

            return songDictionary.Values.ToList();
        }


        [WebMethod(EnableSession = true)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string AddSongToPlaylist(int playlistId, int songId)
        {
            if (HttpContext.Current.Session["UserId"] == null)
            {
                return "Please login first.";
            }

            int userId = Convert.ToInt32(
                HttpContext.Current.Session["UserId"]
            );

            ConnectionCls db = new ConnectionCls();

            string checkPlaylist = "SELECT COUNT(*) FROM Playlists WHERE PlaylistId = "
                                   + playlistId + " AND UserId = " + userId;

            int playlistExists = Convert.ToInt32(db.funScalar(checkPlaylist));

            if (playlistExists == 0)
            {
                return "Invalid playlist.";
            }

            string checkSong = "SELECT COUNT(*) FROM PlaylistSongs WHERE PlaylistId = "
                               + playlistId + " AND SongId = " + songId;

            int songExists = Convert.ToInt32(db.funScalar(checkSong));

            if (songExists > 0)
            {
                return "This song is already in your playlist.";
            }

            string qry = "INSERT INTO PlaylistSongs (PlaylistId, SongId) VALUES ("
                         + playlistId + ", " + songId + ")";

            int result = db.funNonQuery(qry);

            if (result > 0)
            {
                return "Success";
            }

            return "Failed to add song.";
        }


        // REMOVE SONG FROM PLAYLIST
        [WebMethod(EnableSession = true)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string RemoveSongFromPlaylist(int playlistId, int songId)
        {
            if (HttpContext.Current.Session["UserId"] == null)
            {
                return "Please login first.";
            }

            int userId = Convert.ToInt32(
                HttpContext.Current.Session["UserId"]
            );

            ConnectionCls db = new ConnectionCls();

            // Verify playlist ownership
            string checkPlaylist = "SELECT COUNT(*) FROM Playlists WHERE PlaylistId = "
                                   + playlistId + " AND UserId = " + userId;

            int playlistExists = Convert.ToInt32(db.funScalar(checkPlaylist));

            if (playlistExists == 0)
            {
                return "Invalid playlist.";
            }

            // Check whether the song exists in this playlist
            string checkSong = "SELECT COUNT(*) FROM PlaylistSongs WHERE PlaylistId = "
                               + playlistId + " AND SongId = " + songId;

            int songExists = Convert.ToInt32(db.funScalar(checkSong));

            if (songExists == 0)
            {
                return "Song not found in this playlist.";
            }

            // Remove the song
            string qry = "DELETE FROM PlaylistSongs WHERE PlaylistId = "
                         + playlistId + " AND SongId = " + songId;

            int result = db.funNonQuery(qry);

            if (result > 0)
            {
                return "Success";
            }

            return "Failed to remove song.";
        }

        // DELETE PLAYLIST
        [WebMethod(EnableSession = true)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static string DeletePlaylist(int playlistId)
        {
            if (HttpContext.Current.Session["UserId"] == null)
            {
                return "Please login first.";
            }

            int userId = Convert.ToInt32(
                HttpContext.Current.Session["UserId"]
            );

            ConnectionCls db = new ConnectionCls();

            // Verify playlist ownership
            string checkPlaylist = "SELECT COUNT(*) FROM Playlists WHERE PlaylistId = "
                                   + playlistId + " AND UserId = " + userId;

            int playlistExists = Convert.ToInt32(db.funScalar(checkPlaylist));

            if (playlistExists == 0)
            {
                return "Invalid playlist.";
            }

            // Delete songs associated with this playlist
            string deleteSongs = "DELETE FROM PlaylistSongs WHERE PlaylistId = "
                                 + playlistId;

            db.funNonQuery(deleteSongs);

            // Delete the playlist
            string deletePlaylist = "DELETE FROM Playlists WHERE PlaylistId = "
                                    + playlistId + " AND UserId = " + userId;

            int result = db.funNonQuery(deletePlaylist);

            if (result > 0)
            {
                return "Success";
            }

            return "Failed to delete playlist.";
        }
    }
}