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
    public partial class Home : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static List<SongInfo> GetSongs()
        {
            ConnectionCls db = new ConnectionCls();

            string qry = @"SELECT
                    S.SongId,
                    S.SongTitle,
                    S.AudioPath,
                    A.AlbumName,
                    AR.ArtistName
                   FROM Songs S
                   INNER JOIN Albums A
                   ON S.AlbumId = A.AlbumId
                   INNER JOIN SongArtists SA
                   ON S.SongId = SA.SongId
                   INNER JOIN Artists AR
                   ON SA.ArtistId = AR.ArtistId
                   ORDER BY S.SongId";

            DataTable dt = db.funDataTable(qry);

            List<SongInfo> songs = new List<SongInfo>();

            Dictionary<int, SongInfo> songDictionary =
                new Dictionary<int, SongInfo>();

            foreach (DataRow row in dt.Rows)
            {
                int songId = Convert.ToInt32(row["SongId"]);

                if (!songDictionary.ContainsKey(songId))
                {
                    SongInfo song = new SongInfo();

                    song.SongId = songId;
                    song.SongTitle = row["SongTitle"].ToString();
                    song.AudioPath = row["AudioPath"].ToString();
                    song.AlbumName = row["AlbumName"].ToString();
                    song.ArtistName = row["ArtistName"].ToString();

                    songDictionary.Add(songId, song);

                    songs.Add(song);
                }
                else
                {
                    songDictionary[songId].ArtistName +=
                        ", " + row["ArtistName"].ToString();
                }
            }

            return songs;
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static List<AlbumInfo> GetAlbums()
        {
            ConnectionCls db = new ConnectionCls();

            string qry = @"SELECT
                    AlbumId,
                    AlbumName,
                    ReleaseYear,
                    CoverImage
                   FROM Albums
                   ORDER BY AlbumId";

            DataTable dt = db.funDataTable(qry);

            List<AlbumInfo> albums = new List<AlbumInfo>();

            foreach (DataRow row in dt.Rows)
            {
                AlbumInfo album = new AlbumInfo();

                album.AlbumId = Convert.ToInt32(row["AlbumId"]);
                album.AlbumName = row["AlbumName"].ToString();
                album.ReleaseYear = row["ReleaseYear"] == DBNull.Value
                    ? 0
                    : Convert.ToInt32(row["ReleaseYear"]);
                album.CoverImage = row["CoverImage"].ToString();

                albums.Add(album);
            }

            return albums;
        }
    }
}