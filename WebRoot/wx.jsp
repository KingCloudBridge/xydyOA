<%@ page language="java" import="java.util.*" pageEncoding="utf-8"%>
<%
String path = request.getContextPath();
String basePath = request.getScheme()+"://"+request.getServerName()+":"+request.getServerPort()+path+"/";
%>

<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
  <head>
    <base href="<%=basePath%>">
    
    <title>My JSP 'wx.jsp' starting page</title>
    
	<meta http-equiv="pragma" content="no-cache">
	<meta http-equiv="cache-control" content="no-cache">
	<meta http-equiv="expires" content="0">    
	<meta http-equiv="keywords" content="keyword1,keyword2,keyword3">
	<meta http-equiv="description" content="This is my page">
	<!--
	<link rel="stylesheet" type="text/css" href="styles.css">
	
	<meta name="viewport"
	  content="
	    height = [pixel_value | device-height] ,
	    width = [pixel_value | device-width ] ,
	    initial-scale = 0.5 ,
	    minimum-scale = float_value ,
	    maximum-scale = float_value ,
	    user-scalable = [yes | no] ,
	  "
	/>
	<meta name="viewport" content="width=device-width,user-scalable=no" />
	<meta name="viewport" content="width=device-width,target-densitydpi=high-dpi,initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no"/>
	<meta name="viewport" content="width=device-width, minimum-scale=1.0, maximum-scale=2.0" />-->
	<meta content="width=device-width,initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no" name="viewport">
  </head>
  
  <body>

    <a href="www.baidu.com">百度</a>
  </body>
</html>
