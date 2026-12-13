using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SoundFlow
{
    public class SongInfo
    {
        public int SongId { get; set; }
        public string SongTitle { get; set; }
        public string ArtistName { get; set; }
        public string AlbumName { get; set; }
        public string AudioPath { get; set; }

    }

    public class AlbumInfo
    {
        public int AlbumId { get; set; }
        public string AlbumName { get; set; }
        public int ReleaseYear { get; set; }
        public string CoverImage { get; set; }
    }

    public class PlaylistInfo
    {
        public int PlaylistId { get; set; }
        public string PlaylistName { get; set; }
    }

}