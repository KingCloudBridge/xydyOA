Ext.define('XYDYOA.view.dict.DictAgencyEmployeeDetailList', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.dictagencyemployeedetaillist',
	title : '医疗机构列表',
	region : 'east',
	height : 380,
	width : '60%',
	store : 'DictAgencyEmployeeDetail',
	selModel : {selType : 'checkboxmodel'},
	tbar : [{
			xtype : 'panel',
			items : [{
				        xtype : 'panel',
				        frame : true,
						layout : 'hbox',
						items : [{
								xtype : 'selector',
								name : 'agency_name',
								fieldLabel : '单个添加',
								hiddenName : 'agency_code',
								value : "",
								labelWidth : 60,
								store : Ext.create('XYDYOA.store.AgencyData')
							},  {
								xtype : 'button',
								text : '添加机构',
								width : 60,
								action : 'addAgency'
							}, {
								xtype : 'button',
								text : '删除机构',
								width : 60,
								action : 'delAgency'
							}]
				    },{
				        xtype : 'panel',
				        frame : true,
						layout : 'hbox',
						items : [{
								xtype : 'multicombobox',
								name : 'province', 
								fieldLabel: '省份添加',
								labelWidth : 60,
								width : 680,
							    displayField: 'name',
							    valueField: 'code',
								store : Ext.create('XYDYOA.store.DictCProvince')
							}, {
								xtype : 'button',
								text : '批量添加',
								width : 60,
								action : 'batchAddAgency'
							}]
				    }, {
						xtype : 'form',
						layout : 'hbox',
						frame : true,
						items : [{
									xtype : 'selector',
									name : 'agency_name1',
									fieldLabel : '医疗机构',
									hiddenName : 'agency_code',
									value : "",
									labelWidth : 60,
									store : Ext.create('XYDYOA.store.AgencyData')
								}, {
									xtype : 'combo',
									fieldLabel: '省份',
									width : 150,
									name : 'agency_province',
									editable : false,
									store : Ext.create('XYDYOA.store.DictCProvince'),
									displayField : 'name',
									valueField : 'code',
									queryMode : 'local',
									allowBlank : true,
									labelWidth : 30,
									value : ''
								}, {
									xtype : 'combo',
									fieldLabel : '城市',
									width : 150,
									name : 'agency_city',
									editable : false,
									store : Ext.create('XYDYOA.store.DictCCity'),
									displayField : 'name',
									valueField : 'code',
									queryMode : 'local',
									allowBlank : true,
									labelWidth : 30,
									value : ''
								}, {
									xtype : 'textfield',
									name : 'py_code',
									fieldLabel : '编码',
									allowBlank : true,
									width : 150,
									labelWidth : 30
								},{
									xtype : 'hidden',
									name : 'emp_code'
								},{
									xtype : 'button',
									text : '查询',
									width : 60,
									action : 'refresh'
								},{
									xtype:'button',
									text:'重置',
									width : 60,
									action:'reset'
								}]
			}]
	}],
	bbar : [ {
		xtype : 'pagingtoolbar',
		store : 'DictAgencyEmployeeDetail',
		displayInfo : true
	} ],
	initComponent : function() {
		this.columns = [ {
			header : "ID",
			align : 'center',
			flex : 1,
			dataIndex : 'agency_code'
		}, {
			header : "医疗机构名称",
			flex : 4,
			align : 'center',
			dataIndex : 'agency_name',
			renderer : function(value) {
				if(value == null)
					return '(已经添加所有医疗机构)';
				else
					return value;
			}
		} ];

		this.callParent(arguments);
	}
});