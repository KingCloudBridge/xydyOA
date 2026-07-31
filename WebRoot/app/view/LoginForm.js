Ext.define('XYDYOA.view.LoginForm',{
	extend: 'Ext.form.Panel',
	xtype: 'loginform',
	alias: 'widget.loginform',
   	style: 'background-color: rgb(235,235,235)',
	bodyStyle: 'background: url(css/images/login.gif) no-repeat; padding: 60px 20px 5px 20px',
	width: 280,
	border : false,
	plain: true,
	buttonAlign : 'center',
	defaults: {labelWidth: 60, style: 'margin: 8px 0'},
	defaultType : "textfield",
	fieldDefaults : {
		labelWidth : 80,
		labelSeparator : "：",
		anchor : "0",
		labelAlign : "right",
		allowBlank : false
	},
	items : [{
		name : "userId",
		fieldLabel : '登录用户',
		fieldCls : 'user',
		blankText : '登录用户不能为空',
		value:'00000',
		enableKeyEvents:true
	},{
		name : "password",
		fieldLabel : '登录密码',
		fieldCls : 'key',
		blankText : '登录密码不能为空',
		inputType : 'password',
		maxLength : 16,
		value:'xydywyq',
		enableKeyEvents:true
	}]
});