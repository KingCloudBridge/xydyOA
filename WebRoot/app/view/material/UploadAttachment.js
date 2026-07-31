Ext.define('XYDYOA.view.material.UploadAttachment', {
	extend : 'Ext.window.Window',
	alias : 'widget.uploadattachment',
	title : '<span class="commoncss">上传附件</span>',
	layout : 'fit',
	width : 300,
	height : 120,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 280
			},
			frame : true,
			items : [{
						xtype: 'filefield',
						name: 'attachment',
						action: 'put',
						fieldLabel: '上传附件',
						buttonText: '浏览',
						allowBlank: true
					}]
		} ],
		this.buttons = [{
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});