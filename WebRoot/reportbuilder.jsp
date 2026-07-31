<%@ page language="java" import="java.util.*" pageEncoding="UTF-8"%>
<%
	String path = request.getContextPath();
	String basePath = request.getScheme()+"://"+request.getServerName()+":"+request.getServerPort()+path+"/";
%>
<!DOCTYPE html>
<html>
  <head>
    <base href="<%=basePath%>">
    <title>打印预览</title>
	<meta http-equiv="pragma" content="no-cache">
	<meta http-equiv="cache-control" content="no-cache">
	<meta http-equiv="expires" content="0">
	<meta http-equiv="refresh" content="0; <%= request.getParameter("action")+"?paramJson="+java.net.URLEncoder.encode(request.getParameter("paramJson"), "utf-8") %>">
	
	<script type="text/javascript">
	</script>
  </head>
  
  <body>
  </body>
</html>