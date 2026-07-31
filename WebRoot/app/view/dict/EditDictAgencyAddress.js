Ext.define('XYDYOA.view.dict.EditDictAgencyAddress', {
	extend : 'Ext.window.Window',
	alias : 'widget.editdictagencyaddress',
	title : '<span class="commoncss">修改地址信息</span>',
	layout : 'fit',
	width : 380,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	autoScroll : true,
	initComponent : function() {
		this.items = [{
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 300,
				fileUpload : true
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype : 'hiddenfield',
				name : 'agency_code'
			},{
				xtype: 'hiddenfield',
				name: 'serial_id',
				value: '-1'
			},{
				xtype : 'textfield',
				name : 'hosp_name',
				fieldLabel : '医院名称'
			},{
				xtype : 'textfield',
				name : 'address',
				fieldLabel : '地址'
			},{
				xtype : 'textfield',
				name : 'relationship',
				fieldLabel : '联系人'
			},{
				xtype : 'textfield',
				name : 'tel',
				fieldLabel : '电话'
			},{
				xtype : 'textfield',
				name : 'memo',
				fieldLabel : '备注'
			}]
		}], this.buttons = [{
			text : '保存',
			action : 'save'
		},{
			text : '取消',
			scope : this,
			handler : this.close
		}];
		this.callParent(arguments);
	}
});