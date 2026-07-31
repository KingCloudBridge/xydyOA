package util;

import java.io.UnsupportedEncodingException;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import project.MessageRecord;

public class MessageUtil
{
	
	public static boolean delWXEmp(String userId)
	{
		boolean flag = false;
		try
		{
			String url = "http://xydy-pas.com/webChat/wxEmp.do?method=delWXEmp&userId="+userId;
			URL Url = new URL(url);
			HttpURLConnection conn = (HttpURLConnection) Url.openConnection();
			conn.setRequestMethod("POST");
			conn.setUseCaches(false);
			conn.connect();
			conn.getResponseCode();
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			e.printStackTrace();
		}
		return flag;
	}
	public static boolean createWXEmp(String message)
	{
		boolean flag = false;
		try
		{
			String url = "http://xydy-pas.com/webChat/wxEmp.do?method=saveWXEmp&message=" + URLEncoder.encode(message, "utf-8");
			URL Url = new URL(url);
			HttpURLConnection conn = (HttpURLConnection) Url.openConnection();
			conn.setRequestMethod("POST");
			conn.setUseCaches(false);
			conn.connect();
			conn.getResponseCode();
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			e.printStackTrace();
		}
		return flag;
	}
	public static boolean sendMessage(MessageRecord msg)
	{
		String msgjson = JacksonUtil.getJsonFromEntity(msg, "");
		return sendMessage(msgjson);
	}
	
	public static boolean sendMessage(String message)
	{
		boolean flag = false;
		try
		{
			// String url =
			// "http://www.xydy-pas.com/webChat/message.do?method=saveMessage&message="+URLEncoder.encode(message,"utf-8");
			String url = "http://xydy-pas.com/webChat/message.do?method=saveMessage&message=" + URLEncoder.encode(message, "utf-8");
			URL Url = new URL(url);
			HttpURLConnection conn = (HttpURLConnection) Url.openConnection();
			conn.setRequestMethod("POST");
			conn.setUseCaches(false);
			conn.connect();
			conn.getResponseCode();
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			e.printStackTrace();
		}
		return flag;
	}
	
	public static boolean cancelScheduledMessage(String msgid)
	{
		boolean flag = false;
		try
		{
			String url = "http://xydy-pas.com/webChat/message.do?method=cancelScheduledMessage&msgid=" + msgid;
			URL Url = new URL(url);
			HttpURLConnection conn = (HttpURLConnection) Url.openConnection();
			conn.setRequestMethod("POST");
			conn.setUseCaches(false);
			conn.connect();
			conn.getResponseCode();
			
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			e.printStackTrace();
		}
		
		return flag;
	}
	
	public static boolean sendBookHotel(String weiChat, String message)
	{
		boolean flag = false;
		try
		{
			message = getUtf8Url(message);
			//String url = "http://10.10.0.20:8080/webChat/bookHotel.do?method=pcSendBookHotel&weiChat=" + weiChat + "&message=" + URLEncoder.encode(message, "utf-8");
			String url = "http://xydy-pas.com/webChat/bookHotel.do?method=pcSendBookHotel&weiChat=" + weiChat + "&message=" + message;
			URL Url = new URL(url);
			HttpURLConnection conn = (HttpURLConnection) Url.openConnection();
			conn.setRequestMethod("POST");
			conn.setUseCaches(false);
			conn.connect();
			conn.getResponseCode();
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			e.printStackTrace();
		}
		return flag;
	}
	
	private static String getUtf8Url(String url)
	{
		char[] chars = url.toCharArray();
		StringBuilder utf8Url = new StringBuilder();
		final int charCount = chars.length;
		for (int i = 0; i < charCount; i++)
		{
			byte[] bytes = ("" + chars[i]).getBytes();
			if (bytes.length == 1)
			{
				utf8Url.append(chars[i]);
			} else
			{
				try
				{
					utf8Url.append(URLEncoder.encode(String.valueOf(chars[i]), "UTF-8"));
				} catch (UnsupportedEncodingException e)
				{
					e.printStackTrace();
				}
			}
		}
		return utf8Url.toString();
	}
	
	public static boolean cancelBookHotel(String weiChat, String message)
	{
		boolean flag = false;
		try
		{
			String url = "http://xydy-pas.com/webChat/bookHotel.do?method=pcCancelBookHotel&weiChat=" + weiChat + "&message=" + URLEncoder.encode(message, "utf-8");
			// String url =
			// "http://localhost:8080/webChat/bookHotel.do?method=pcCancelBookHotel&weiChat="+weiChat+"&message="+URLEncoder.encode(message,"utf-8");//bookhotel_test
			URL Url = new URL(url);
			HttpURLConnection conn = (HttpURLConnection) Url.openConnection();
			conn.setRequestMethod("POST");
			conn.setUseCaches(false);
			conn.connect();
			conn.getResponseCode();
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			e.printStackTrace();
		}
		return flag;
	}
	
	public static boolean sendCassetteShip(String weiChat, String message)
	{
		boolean flag = false;
		try
		{
			String url = "http://xydy-pas.com/webChat/cassette.do?method=sendCassetteShip&weiChat=" + weiChat + "&message=" + URLEncoder.encode(message, "utf-8");
			// String url =
			// "http://localhost:8080/webChat/cassette.do?method=sendCassetteShip&weiChat="+weiChat+"&message="+URLEncoder.encode(message,"utf-8");//cassette_ship_test
			URL Url = new URL(url);
			HttpURLConnection conn = (HttpURLConnection) Url.openConnection();
			conn.setRequestMethod("POST");
			conn.setUseCaches(false);
			conn.connect();
			conn.getResponseCode();
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			e.printStackTrace();
		}
		return flag;
	}
}
