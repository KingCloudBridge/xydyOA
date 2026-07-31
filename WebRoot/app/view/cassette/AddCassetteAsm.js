Ext.define('XYDYOA.view.cassette.AddCassetteAsm',{
	extend: 'Ext.window.Window',
	alias: 'widget.addcassetteasm',
	title : '<span class="commoncss">新建样品装配单</span>',
	layout : 'fit',
	width : 300,
	height : 130,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	initComponent : function(){
		this.items = [{
            xtype: 'form',
            fieldDefaults: {
	  		labelSeparator: ':', 				
				msgTaret: 'side',				
//				margin: '0,10',
				width : 250,
				labelWidth : 70,
				labelAlign : 'left'
			},
			bodyPadding: 5,
			frame: true,
			layout: {
		        type : 'table',
		        columns : 1
		    },
            items: [{
					xtype : 'datefield',
					name : 'asm_date',
					fieldLabel : '装配日期',
					format : 'Y-m-d H:i:s',
					editable : false,
					value:new Date()
				},{
					xtype : 'textfield',
					fieldLabel : '备注',
					name : 'remark'
				}]
		}], 
		this.buttons = [{
			text : '保存',
			action : 'save'
		},{
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	
	}
})