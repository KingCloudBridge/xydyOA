// 模块功能：状态栏设置工具类

var sysMainStatusBar = undefined; // 状态栏状态栏；
var sysMainClock = undefined;
var sysLoginInfo = undefined;
Ext.ns('sysTipsManage');
Ext.ns('sysTipsManage.statusInfo');
Ext.ns('sysTipsManage.oaStatusInfo')
Ext.ns('sysTipsManage.statusError');
Ext.ns('sysTipsManage.setClock');
Ext.ns('sysTipsManage.setLoginInfo');
sysTipsManage.statusInfo = function(infoDesc) {
	if (sysMainStatusBar !== undefined) {
		try {
			sysMainStatusBar.setStatus({
						text : infoDesc,
						iconCls : "x-status-valid",
						clear : {wait: 2000, anim: true, useDefaults: false}
					});
		} catch (ex) {
			alert('设置状态栏时，发生错误: ' + ex.name + ':' + ex.message);
		}
	}
}
sysTipsManage.oaStatusInfo = function(infoDesc,statusBar) {
	if (statusBar !== undefined) {
		try {
			statusBar.setStatus({
						text : infoDesc,
						iconCls : "x-status-valid",
						clear : {wait: 2000, anim: true, useDefaults: false}
					});
		} catch (ex) {
			alert('设置状态栏时，发生错误: ' + ex.name + ':' + ex.message);
		}
	}
}
sysTipsManage.statusError = function(infoDesc) {
	if (sysMainStatusBar !== undefined) {
		try {
			sysMainStatusBar.setStatus({
						text : infoDesc,
						iconCls : "x-status-error",
						clear : {wait: 2000, anim: true, useDefaults: false}
					});
		} catch (ex) {
			alert('设置状态栏时，发生错误: ' + ex.name + ':' + ex.message);
		}
	}
}
sysTipsManage.setClock = function(infoDesc) {
	Ext.getCmp('sysTime').setText(infoDesc);
}
sysTipsManage.setLoginInfo = function(infoDesc, clearInfo) {
	if (sysLoginInfo !== undefined) {
		try {
			sysLoginInfo.setText(infoDesc);
		} catch (ex) {
			alert('设置登录信息栏时，发生错误: ' + ex.name + ':' + ex.message);
		}
	}
}