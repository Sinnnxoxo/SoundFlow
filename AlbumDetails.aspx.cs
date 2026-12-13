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
    public partial class AlbumDetails : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static AlbumInfo GetAlbumDetails(int albumId)
        {
            ConnectionCls db = new ConnectionCls();

            string qry = @"SELECT
                    AlbumId,
                    AlbumName,
                    ReleaseYear,
                    CoverImage
                   FROM Albums
                   WHERE AlbumId = " + albumId;

            DataTable dt = db.funDataTable(qry);

            if (dt.Rows.Count > 0)
            {
                AlbumInfo album = new AlbumInfo();

                album.AlbumId = Convert.ToInt32(dt.Rows[0]["AlbumId"]);
                album.AlbumName = dt.Rows[0]["AlbumName"].ToString();

                album.ReleaseYear = dt.Rows[0]["ReleaseYear"] == DBNull.Value
                    ? 0
                    : Convert.ToInt32(dt.Rows[0]["ReleaseYear"]);

                album.CoverImage = dt.Rows[0]["CoverImage"].ToString();

                return album;
            }

            return null;
        }


        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public static List<SongInfo> GetAlbumSongs(int albumId)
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
                   WHERE S.AlbumId = " + albumId + @"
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
    }
}