Ext.define('XYDYOA.view.cassette.YhCasInventoryQuery',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhcasinventoryquery',
	region: 'center',
	columnLines: true,
	height: 380,
	frame: true,
	store: 'YhCasInventoryQuery',
	tbar: [{
		xtype: 'buttongroup',
		columns: 11,
		floatable: true,
		defaults: {
			scale: 'small',
			align: 'left',
			labelAlign: 'right',
			labelWidth: 60,
			width: 100
		},
		bodyPadding: 5,
		frame: true,
		items: [{
			xtype: 'button',
			text: '刷新',
			iconCls: 'refresh',
			action: 'refresh',
			width: 50
		},{
			xtype: 'button',
			text: '显示库存明细',
			iconCls: 'attach',
			action: 'showdetail'
		},{
			xtype: 'button',
			text: '打印查询结果',
			iconCls: 'preb_print1',
			action: 'printQuery'
		},{
			xtype: 'button',
			text: '导出查询结果',
			iconCls: 'basket_remove',
			action: 'output'
		},{
			xtype:'textfield',
			name : 'cas_id',
			fieldLabel : 'CAS_ID',
			emptyText: '请输入...',
			width : 160
		},{
			xtype : 'combo',
			fieldLabel : '药盒颜色',
			name : 'cas_code',
			editable : false,
			store : new Ext.data.SimpleStore({
				fields: ['code', 'name'],
				data: [['L', '蓝色药盒'], ['Z', '棕色药盒']
						]
			}),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			value:'',
			width : 160
		},{
			xtype : 'combo',
			fieldLabel : '羽根型号',
			name : 'vane',
			editable : false,
			store : Ext.create('XYDYOA.store.YhPartTypeData'),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			emptyText: '请输入...',
			value:'',
			width : 160
		},{
			xtype : 'combo',
			fieldLabel : '药盒状态',
			name : 'store_type',
			editable : false,
			store : new Ext.data.SimpleStore({
				fields: ['code', 'name'],
				data: [['1', '成品'], ['2', '返回品'], ['3', '二次库']
						]
			}),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			value:'1',
			width : 160
		},{
			xtype : 'button',
			text : '查询',
			iconCls : 'query',
			action : 'query'
		},{
			xtype : 'button',
			text : '重置',
			iconCls : 'reset',
			action : 'reset'
		}]
	}],
	selModel: {selType:'checkboxmodel'},
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhCasInventoryQuery',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: '药盒代码',
			align: 'center',
			flex: 1,
			dataIndex: 'cas_id'
		},{
			header: '药盒名称',
			align: 'center',
			flex: 1,
			dataIndex: 'cassette_name',
//			renderer : function(value) {
//			switch (value) {
//			case 'L':
//				return "蓝色药盒";
//			case 'Z':
//				return "棕色药盒";
//			default:
//				return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
//			}
//		}	
		},{
			header: '医院名称',
			align: 'center',
			flex: 1,
			dataIndex: 'agency_name'
		},{
			header : "高低杯",
			dataIndex : 'cup',
			align : 'left',
			flex : 0.5
        },{
			header: '羽根',
			align: 'center',
			flex: 0.5,
			dataIndex: 'vane'
		},{
			header : "杯号",
			dataIndex : 'slidingholder',
			align : 'left',
			flex : 0.5
        },{
			header : "下出口",
			dataIndex : 'tip',
			align : 'left',
			flex : 0.5
        },{
			header : "挡片",
			dataIndex : 'partition_plate',
			align : 'left',
			flex : 0.5
        },{
			header: '药盒库存量',
			align: 'center',
			flex: 1,
			dataIndex: 'acct_qty'
		}];
		this.callParent(arguments);
	}
})