Ext.define('XYDYOA.view.dict.DictCProjectList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictcprojectlist',
	region : 'west',
	width : 750,
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictCProject',
	tbar: [{
			xtype: 'panel',
			frame : true,
			items:[{
				   xtype: 'panel',
				   items:[{
							xtype: 'button', 
							text: '刷新页面',
							action: 'refresh'
						  },{
							xtype: 'button', 
							text: '添加项目',
							action: 'add'
						  },{
							xtype: 'button', 
							text: '修改项目',
							action: 'update'
						  },{
							xtype: 'button', 
							text: '删除项目',
							action: 'del'
						  },{
							xtype: 'button', 
							text: '重置',
							action: 'reset'
						  }]
				 },{
					xtype: 'form',
					frame : true,
					layout: {
					        type: 'table',
					        columns: 4
					    },
					defaults : {width : 200,labelWidth : 80,labelAlign : 'right'},
					items:[{
							xtype: 'datefield',
							name:'startDate',
							fieldLabel: '开始日期',
							format:'Y-m-d'
					  	  },{
							xtype: 'datefield',
							name:'endDate',
							fieldLabel: '结束日期',
							format:'Y-m-d'
					  	  },{
								xtype : 'combo',
								name : 'reg_flag',
								fieldLabel : '是否报备',
								minChars : 6,
								queryDelay : 300,
								triggerAction : 'all',
								store : 'Public',
								valueField : 'code',
								displayField : 'name',
								forceSelection : true,
								typeAhead : true,
								value : 'N',
								queryMode : 'local'
						}]
				 }]
			}],
    selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictCProject',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
						header : "项目编码",
						align : 'center',
						flex: 2,
						dataIndex : 'prj_code'
					}, {
						header : "项目名称",
						flex: 3,
						align : 'center',
						dataIndex : 'prj_name'
					}, {
						header : "项目别名",
						align : 'center',
						flex: 2,
						dataIndex : 'prj_alias'
					}, {
						header : "医疗机构",
						align : 'center',
						flex: 2,
						dataIndex : 'hosp_name'
					}, {
						header : "代理商",
						align : 'center',
						flex: 1,
						dataIndex : 'agent_name'
					}, {
						header : "项目团队",
						align : 'center',
						flex: 1,
						dataIndex : 'team_name'
					},{
						header : "报备",
						align : 'center',
						flex: 1,
						dataIndex : 'reg_flag',
						renderer : function(value) {
							if (value === '0') {
								return "<span style='color:red;font-weight:bold;'>未报备</sapn>";
							}
							if (value === '1') {
								return "<span style='color:green;font-weight:bold;'>已报备</sapn>";
							}
						}
					}];
        this.callParent(arguments);
    }
});
