Ext.define('XYDYOA.view.part.YhPartInventoryQuery',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhpartinventoryquery',
	region: 'center',
	columnLines: true,
	height: 380,
	frame: true,
	store: 'YhPartInventoryQuery',
	tbar: [{
		xtype: 'buttongroup',
		columns: 7,
		floatable: true,
		defaults: {
			scale: 'small',
			align: 'left',
//			height: 25,
			labelAlign: 'right',
			labelWidth: 60,
			width: 120
		},
		bodyPadding: 6,
		frame: true,
		items: [{
			xtype: 'button',
			text: '刷新',
			iconCls: 'refresh',
			action: 'refresh'
		},{
			xtype: 'button',
			text: '显示库存明细',
			iconCls: 'attach',
			action: 'showdetail'
		},{
			xtype: 'button',
			text: '打印查询结果',
			iconCls: 'preb_print1',
			action: 'print'
		},{
			xtype: 'button',
			text: '导出查询结果',
			iconCls: 'basket_remove',
			action: 'output'
		},{
			xtype: 'button',
			text: '零件出入明细汇总',
			iconCls: 'part_collect',
			action: 'collect',
			colspan: 2
		},{
			width: 160,
			colspan: 1,
			xtype : 'combo',
			fieldLabel : '零件名称',
			name : 'part_code',
			editable : false,
			store : Ext.create('XYDYOA.store.YhpartinfoData'),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			emptyText: '请选择...',
			value:''
		},{
			width: 160,
			colspan: 1,
			xtype : 'combo',
			fieldLabel : '零件规格',
			name : 'part_spec',
//			editable : false,
			typeAhead: true,
			lastQuery: '',
			store : 'YhPartGGType',//Ext.create('XYDYOA.store.YhPartGGTypeData'),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			emptyText: '请输入...',
			forceSelection: true,	//限制为列表中的某个值
			value:''
		},{
			width: 160,
			colspan: 1,
			xtype: 'combo',
			name: 'part_status',
			fieldLabel: '零件状态',
			minChars : 6,
			queryDelay: 300,
			triggerAction: 'all',
			store: new Ext.data.SimpleStore({
						fields: ['code', 'name'],
						data: [['', '全部'], ['1', '有库存']
								,['2','零库存'],['3','低于库存警戒']
								,['4','高于库存警戒'],['5','呆滞库存']]
			}),
			valueField : 'code',
			displayField : 'name',
			forceSelection : true,
			editable: false,
//				typeAhead : true,
			queryMode : 'local',
			value:''
		},{
			width: 160,
			colspan: 1,
			xtype: 'combo',
			name: 'part_sort',
			fieldLabel: '排序方式',
			minChars : 6,
			queryDelay: 300,
			triggerAction: 'all',
			store: new Ext.data.SimpleStore({
						fields: ['code', 'name'],
						data: [['', '默认排序'], ['1', '数量从大到小']
								,['2','数量从小到大']]
			}),
			valueField : 'code',
			displayField : 'name',
			forceSelection : true,
			editable: false,
//				typeAhead : true,
			queryMode : 'local',
			value:''
		},{
			xtype : 'button',
			text : '查          询',
			iconCls : 'query',
			action : 'query'
		},{
			xtype : 'button',
			text : '重          置',
			iconCls : 'reset',
			action : 'reset'
			
		}]
	}],
	selModel: {selType:'checkboxmodel'},
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhPartInventoryQuery',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: '零件代码',
			align: 'right',
			flex: 1,
			dataIndex: 'part_code'
		},{
			header: '零件名称',
			align: 'left',
			flex: 1,
			dataIndex: 'part_name'
		},{
			header: '零件规格',
			align: 'center',
			flex: 1,
			dataIndex: 'part_spec'
		},{
			header: '零件库存量',
			align: 'right',
			flex: 1,
			dataIndex: 'part_qty'
		},{
			header: '单位',
			align: 'left',
			flex: 1,
			dataIndex: 'part_unit'
		},{
			header: '最低库存量',
			align: 'right',
			flex: 1,
			dataIndex: 'min_store_qty'
		}];
		this.callParent(arguments);
	}
})