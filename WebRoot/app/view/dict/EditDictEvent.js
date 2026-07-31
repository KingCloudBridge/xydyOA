/**
 * 事件类型字典编辑视图
 * aaron
 */
Ext.define('XYDYOA.view.dict.EditDictEvent',{
    extend: 'Ext.window.Window',
    alias : 'widget.editdictevent',
	title : '<span class="commoncss">添加事件信息</span>',
	layout : 'fit',
	width : 480,
	height: 500,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
    saveOrUpdate:'',
    initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				labelWidth: 80,
				msgTarget: 'side',
				width: 430
			},
			bodyPadding: 5,
			maxHeight : 500,
			autoScroll : true,
			frame: true,
			items: [{
				xtype : 'textfield',
				name : 'code',
				fieldLabel: '事件类型编码',
				allowBlank: false,
				blankText: '事件类型名称不能为空！',
				regex : /^[0-9]{4}$/,
				regexText: '事件类型编码格式不正确',
				maskRe : /^[0-9]$/
			},{
				xtype: 'textfield',
				fieldLabel: '事件类型名称',
				allowBlank: false,
				blankText: '事件类型名称不能为空！',
				maxLength: 32,
				maxLengthText: '事件类型名称最长为32位',
				name : 'name'
			},{
				xtype: 'textfield',
				fieldLabel: '事件类型描述',
				allowBlank: false,
				blankText: '事件类型描述不能为空！',
				maxLength: 100,
				maxLengthText: '事件类型描述最长为100位',
				name : 'prj_desc'
			},{
				xtype:'displayfield',
				value:'<font style="margin-left:90px;color:#99bce8">输入框类型</font><font style="margin-left:100px;color:#99bce8">名称</font>'
			},{
				xtype : 'fieldcontainer',
				fieldLabel : '事件模式',
				layout : 'column',
				name : 'event_schema',
				items : []
			}]
		}],
		this.buttons = [{
			text: '添加模式',
			action: 'add'
		},{
			text: '移除模式',
			action: 'remove'
		},{
			text: '保存',
			action: 'save'
		},{
			text: '取消',
			scope: this,
			handler: this.close
		}];
		this.callParent(arguments);
	}
});