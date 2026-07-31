package util;

import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class JdbcUtil
{
	
	public static void close( PreparedStatement ps, Connection conn, ResultSet rs)
	{
		try
		{
			if (rs != null)
			{
				rs.close();
			}
		} catch (SQLException e)
		{
			e.printStackTrace();
		}
		try
		{
			if (ps != null)
			{
				ps.close();
			}
		} catch (SQLException e)
		{
			e.printStackTrace();
		}
		
		try
		{
			if (conn != null)
			{
				conn.close();
			}
		} catch (Exception e)
		{
			e.printStackTrace();
		}
	}
	
	public static void close(CallableStatement call, Connection conn, ResultSet rs)
	{
		try
		{
			if (rs != null)
			{
				rs.close();
			}
		} catch (SQLException e)
		{
			e.printStackTrace();
		}
		try
		{
			if (call != null)
			{
				call.close();
			}
		} catch (SQLException e)
		{
			e.printStackTrace();
		}
		
		try
		{
			if (conn != null)
			{
				conn.close();
			}
		} catch (Exception e)
		{
			e.printStackTrace();
		}

	}
	
	public static void close(CallableStatement call, Connection conn)
	{
		try
		{
			if (call != null)
			{
				call.close();
			}
		} catch (SQLException e)
		{
			e.printStackTrace();
		}
		
		try
		{
			if (conn != null)
			{
				conn.close();
			}
		} catch (Exception e)
		{
			e.printStackTrace();
		}
	}
}
