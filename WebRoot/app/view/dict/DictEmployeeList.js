Ext.define('XYDYOA.view.dict.DictEmployeeList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictemployeelist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictEmployee',
	tbar: [{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   frame : true,
			   items:[{
						xtype: 'button', 
						text: '刷新页面',
						//itemId : 'Query',
						action: 'refresh'
					  },{
						xtype: 'button', 
						text: '添加字典',
						action: 'addEmployee'
					  },{
						xtype: 'button', 
						text: '修改字典',
						action: 'updateEmployee'
					  },{
						xtype: 'button', 
						text: '删除字典',
						action: 'delEmployee'
					  }]
			 },{
				xtype: 'form',
				frame : true,
				layout: {
				        type: 'table',
				        columns: 7
				    },
				defaults : {width : 200,labelWidth : 100,labelAlign : 'right'},
				items:[{
						xtype : 'selector',
						name : 'dept_code_ref',
						fieldLabel : '所属部门',
						hiddenName : 'dept_code',
						store : Ext.create('XYDYOA.store.DeptData'),
						labelWidth : 55
					},{
						xtype : 'combo',
						name : 'month',
						fieldLabel : '生日月份',
						allowBlank : true,
						labelWidth : 60,
						store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
		                        {"value":"01","name":"1月"},
		                        {"value":"02","name":"2月"},
		                        {"value":"03","name":"3月"},
		                        {"value":"04","name":"4月"},
		                        {"value":"05","name":"5月"},
		                        {"value":"06","name":"6月"},
		                        {"value":"07","name":"7月"},
		                        {"value":"08","name":"8月"},
		                        {"value":"09","name":"9月"},
		                        {"value":"10","name":"10月"},
		                        {"value":"11","name":"11月"},
		                        {"value":"12","name":"12月"},
		                    ]
		                }),
		                displayField: 'name',
		                valueField: 'value',
		                typeAhead:false,
		                editable:false 
					},{
						xtype : 'selector',
						name : 'name_code',
						fieldLabel : '姓名',
						hiddenName : 'code',
						store : Ext.create('XYDYOA.store.EmployeeData'),
						labelWidth : 55
					},{
					xtype: "combo",
				    fieldLabel: "性别",
				    vertical: false,
				    name:'cont_gender',
				    store: Ext.create('Ext.data.Store', {
	                    fields: ['value', 'name'],
	                    data: [
	                        {"value":"0","name":"男"},
	                        {"value":"1","name":"女"}
	                        ]
	                	}),
	                        displayField: 'name',
			                valueField: 'value',
			                labelWidth : 50,
			                typeAhead:false,
			                editable:false 
				    },{
						xtype: 'button', 
						text: '查询',
						action: 'query',
						width : 60
					  },{
							xtype: 'button', 
							text: '重置',
							action: 'reset',
							width : 60
						  }]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictEmployee',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
						header : "员工编码",
						align : 'center',
						flex : 1,
						dataIndex : 'code'
					}, {
						header : "姓名",
						flex : 1.5,
						align : 'center',
						dataIndex : 'name'
					}, {
						header : "启用",
						align : 'center',
						flex : 1,
						dataIndex : 'deleted_flag',
						renderer : function(value) {
							if (value === '1') {
								return "<span style='color:red;font-weight:bold;'>停用</sapn>";
							}
							return "<span style='color:green;font-weight:bold;'>启用</sapn>";
						}
					}, {
						header : "考勤",
						align : 'center',
						flex : 1,
						dataIndex : 'attendance_flag',
						renderer : function(value) {
							if (value === '0') {
								return "<span style='color:red;font-weight:bold;'>不参加</sapn>";
							}
							return "<span style='color:green;font-weight:bold;'>参加</sapn>";
						}
					}, {
						header : "地区",
						align : 'center',
						flex : 1,
						dataIndex : 'region'
					}, {
						header : "性别",
						align : 'center',
						flex : 1,
						dataIndex : 'gender',
						renderer : function(value) {
							switch (value) {
							case '1':
								return "女";
							case '0':
								return "男";
							default:
								return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
							}
						}
					}, {
						header : "职位",
						align : 'center',
						flex : 2.5,
						dataIndex : 'position'
					}, {
						header : "汇报对象",
						align : 'center',
						flex : 1,
						dataIndex : 'report_to_ref'
					}, {
						header : "部门",
						align : 'center',
						flex : 1,
						dataIndex : 'dept_code_ref'
					}];
        this.callParent(arguments);
    }
});
