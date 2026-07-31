/**
 * 经理职权字典编辑视图
 * aaron
 */
Ext.define('XYDYOA.view.dict.EditDictManagerAuthority',{
    extend: 'Ext.window.Window',
    alias : 'widget.editdictmanagerauthority',
	title : '<span class="commoncss">添加经理信息</span>',
	layout : 'fit',
	width : 380,
//	height : 180,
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
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items: [{
				xtype : 'selector',
				name : 'emp_name',
				fieldLabel : '经理',
				hiddenName : 'emp_code',
				value:"",
				allowBlank: false,
				blankText: '请选择经理',
				labelWidth: 40,
				store : Ext.create('XYDYOA.store.EmployeeData')
			},{
				xtype : 'selector',
				name : 'emp_name',
				fieldLabel : '员工',
				hiddenName : 'emp_code',
				value:"",
				allowBlank: false,
				blankText: '请选择员工',
				labelWidth: 40,
				store : Ext.create('XYDYOA.store.EmployeeData')
			}]
		}],
		this.buttons = [{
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