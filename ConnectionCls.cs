using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

using System.Data;
using System.Data.SqlClient;

namespace SoundFlow
{
    public class ConnectionCls
    {
        private readonly SqlConnection con;
        private SqlCommand cmd;
        private SqlDataAdapter da;

        public ConnectionCls()
        {
            con = new SqlConnection(@"server=localhost\SQLEXPRESS;database=SoundFlow;Integrated Security = True;");
        }

        public int funNonQuery(string qry)
        {
            if(con.State == ConnectionState.Open)
            {
                con.Close();
            }

            cmd = new SqlCommand(qry,con);

            con.Open();
            int res = cmd.ExecuteNonQuery();
            con.Close();

            return res;
        }
        public string funScalar(string qry)
        {
            if(con.State == ConnectionState.Open)
            {
                con.Close();
            }

            cmd = new SqlCommand(qry,con);

            con.Open();
            string res = cmd.ExecuteScalar().ToString();
            con.Close();

            return res;
        }
        public SqlDataReader funReader(string qry)
        {
            if(con.State == ConnectionState.Open)
            {
                con.Close();
            }

            cmd = new SqlCommand(qry,con);

            con.Open();
            SqlDataReader dr = cmd.ExecuteReader();

            return dr;
        }

        public DataSet funDataSet(string qry)
        {
            if (con.State == ConnectionState.Open)
            {
                con.Close();
            }

            da = new SqlDataAdapter(qry, con);

            DataSet ds = new DataSet();

            da.Fill(ds);

            return ds;
        }
        public DataTable funDataTable(string qry)
        {
            if (con.State == ConnectionState.Open)
            {
                con.Close();
            }

            da = new SqlDataAdapter(qry, con);

            DataTable dt = new DataTable();

            da.Fill(dt);

            return dt;
        }
    }
}