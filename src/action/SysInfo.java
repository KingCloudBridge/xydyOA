package action;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.Date;

import javax.servlet.ServletConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServlet;

public class SysInfo extends HttpServlet {
	private static final long serialVersionUID = 1L;
	public SysInfo() {
		super();
	}
	public void destroy() {
		super.destroy(); 
	}
	public void init(ServletConfig config) throws ServletException {
		super.init(config);
	}
	
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
		response.setContentType("text/html");
		PrintWriter out = response.getWriter();				
		out.println("<!DOCTYPE HTML PUBLIC \"-//W3C//DTD HTML 4.01 Transitional//EN\">");
		out.println("<HTML>");
		Date CurrTime = new Date(System.currentTimeMillis());
		out.println("  <HEAD><TITLE>SysInfo time</TITLE></HEAD>");
		out.println("  <BODY>");
		out.print("" + String.valueOf(CurrTime) + "");
		out.print(this.getClass());
		out.println(", using the service");
		out.println("  </BODY>");
		out.println("</HTML>");
		out.flush();
		out.close();		
		super.service(request, response);
	}
}
