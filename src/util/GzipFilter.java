package util;

import java.io.*;

import javax.servlet.*;
import javax.servlet.http.*;

public class GzipFilter implements Filter {
	
	public void init(FilterConfig arg0) throws ServletException {
		// TODO Auto-generated method stub

	}

	public void destroy() {
		// TODO Auto-generated method stub

	}

	public void doFilter(ServletRequest request, ServletResponse response,
			FilterChain chain) throws IOException, ServletException {
		// TODO Auto-generated method stub
        String url = ((HttpServletRequest) request).getServletPath();
        if(url.endsWith(".gz.js")){
        	((HttpServletResponse)response).setHeader("Content-Encoding", "gzip");        	
        }
        chain.doFilter(request, response);
	}


}
