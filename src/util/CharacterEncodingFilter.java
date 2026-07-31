package util;

import java.io.IOException;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletResponse;

public class CharacterEncodingFilter implements Filter
{
	
	protected String encoding;
	protected FilterConfig filterConfig;
	
	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
			throws IOException, ServletException
	{
		
		try
		{
			request.setCharacterEncoding(encoding);
			((HttpServletResponse) response).setContentType("text/html;charset=" + encoding);
		} catch (Exception e)
		{
			e.printStackTrace();
			chain.doFilter(request, response);
		}
		chain.doFilter(request, response);
	}
	
	public void init(FilterConfig config) throws ServletException
	{
//		System.out.println("过滤器开始工作");
		this.filterConfig = config;
		this.encoding = filterConfig.getInitParameter("encoding");
	}
	
	public void destroy()
	{
		this.filterConfig = null;
		this.encoding = null;
	}
	
}
