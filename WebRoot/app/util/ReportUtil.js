Ext.ns('ReportManage');
Ext.ns('ReportManage.InitReportUtil');
/*
 * 执行PreviewReport和PrintReport时ReportInfo为json格式的报告参数: 
 var ReportInfo='{' +
 '"report_name": "201.fr3",' + '"params": [' + '{' + ' "param_name":
 "group_id", ' + ' "param_value": "T1",' + ' "param_type": "string"' + '},' +
 '{' + ' "param_name": "curr_date", ' + ' "param_value": "2012-5-18",' + '
 "param_type": "datetime"' + '}' + ']' + '}';
 */
var ReportUtil;
ReportManage.InitReportUtil = function() {
	
	var ReportObject = document.getElementById('ReportObject');
	var ReportObjectLoaded = true;
	var configStr = '';
	
	Ext.Ajax.request({
		url : 'ReportServerConfigAction.action', // 调用动作
		method : 'POST',
		successProperty : 'success',
		success : function(response, opts) {
			var config = Ext.decode(Ext.decode(response.responseText).reportServerConfig);
			configStr = '{"host":"' + config.host + '", "port":"' + config.port + '", "loginuser":"sa", "password":"chis", "dbstrid":"lisdb"}';
			if(Ext.isIE){
				try {
					ReportObject.InitReport(configStr); 
				} catch (ex) {
					ReportObjectLoaded = false;
					Ext.Msg.alert('提示', '打印服务对象未检测到或者配置不正确！' + ex.name + ',' + ex.message);
				}
			}
		},
		failure : function(response, opts) {
			Ext.Msg.alert('提示', '获取报表服务器信息失败,请联系管理员.');
		}
	});
	
    //返回封装的调用
	return {
		getReportObjectLoaded : function() {
			return ReportObjectLoaded;
		},
		execPreviewReport : function(ReportInfo, PreviewInfo) {
			if (!ReportObjectLoaded) {
				Ext.Msg.alert('提示', '打印服务对象未初始化,不能执行预览!');
				return;
			}
			ReportObject.PreviewReport(ReportInfo, configStr);
		},
		execPrintReport : function(ReportInfo, PrintInfo) {
			if (!ReportObjectLoaded) {
				Ext.Msg.alert('提示', '打印服务对象未初始化,不能执行打印!');
				return;
			}
			ReportObject.PrintReport(ReportInfo, configStr);
		}
	}
}