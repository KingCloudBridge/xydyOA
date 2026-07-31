<%@ page language="java" import="java.util.*" pageEncoding="UTF-8"%>
<%
	String path = request.getContextPath();
	String basePath = request.getScheme()+"://"+request.getServerName()+":"+request.getServerPort()+path+"/";
%>
<!DOCTYPE html>
<html>
  <head>
    <base href="<%=basePath%>">
    <title>附件下载</title>
	<meta http-equiv="pragma" content="no-cache">
	<meta http-equiv="cache-control" content="no-cache">
	<meta http-equiv="expires" content="0">    
	<meta http-equiv="refresh" content="0; <%= request.getParameter("action")+"?code="+request.getParameter("code")+"&id="+request.getParameter("id") %>">
	
	<script type="text/javascript">
	function closewin()
	{
		self.opener=null;
		self.close();
	}
	
	window.setTimeout("closewin()",1500);
	</script>
  </head>
  
  <body>
    	正在下载文件…<br>
  </body>
</html>