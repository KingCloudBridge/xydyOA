Ext.define('XYDYOA.view.dict.EditDictAgencyQulification', {
	extend : 'Ext.window.Window',
	alias : 'widget.editdictagencyqulification',
	title : '<span class="commoncss">修改资历信息</span>',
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
				name: 'qulification_id',
				value: '-1'
			},{
				xtype : 'textfield',
				name : 'qulification_title',
				fieldLabel : '资质名称',
				allowBlank : false,
				blankText : '不能为空！',
				maxLength: '60',
				maxLengthText: '名称不能超过60位'
			},{
				xtype : 'filefield',
				name : 'qulification_img',
				fieldLabel : '资质照片',
				buttonText : '浏览',
				emptyText: '请选择图片…',
				allowBlank : false,
				blankText : '不能为空！',
				maxLength : '5242880'
			},{
				xtype : 'hiddenfield',
				name : 'create_time'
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