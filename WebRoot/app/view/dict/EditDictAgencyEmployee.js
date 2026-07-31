/**
 * 经理职权字典编辑视图
 * aaron
 */
Ext.define('XYDYOA.view.dict.EditDictAgencyEmployee',{
    extend: 'Ext.window.Window',
    alias : 'widget.editdictagencyemployee',
	title : '<span class="commoncss">添加员工-医疗机构信息</span>',
	layout : 'fit',
	width : 380,
//	height : 280,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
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
				fieldLabel : '员工',
				hiddenName : 'emp_code',
				value:"",
				allowBlank: false,
				blankText: '请选择员工',
				store : Ext.create('XYDYOA.store.EmployeeData')
			},{
				xtype : 'selector',
				name : 'agency_name',
				fieldLabel : '医疗机构',
				hiddenName : 'agency_code',
				value:"",
				allowBlank: false,
				blankText: '请选择医疗机构',
				store : Ext.create('XYDYOA.store.AgencyData')
			}, {
				xtype : 'checkbox',
				name : 'isAddAll',
				fieldLabel : '所有医院',
				boxLabel : '（勾选后可以管理所有医院信息）'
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