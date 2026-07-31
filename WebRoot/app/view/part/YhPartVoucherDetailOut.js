Ext.define('XYDYOA.view.part.YhPartVoucherDetailOut',{
	extend: 'Ext.grid.Panel',
	title: '<span class="commoncss">零件出库详情</span>',
	alias: 'widget.yhpartvoucherdetailout',
	region: 'south',
	columnLines: true,
	collapsible: true,
	layout: 'border',
	split: true,
	height: 200,
	width: '100%',
	frame: true,
	store: 'YhPartVoucherDetailOut',
//	selModel: {selType: 'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhPartVoucherDetailOut',
		displayInfo: true
	}],
	selModel : Ext.create('Ext.selection.CheckboxModel', 
	{mode : 'SINGLE'}),
			features: [{
				groupByText: "当前字段分组",
		        groupHeaderTpl : '{name}',
		        showGroupsText : "展示分组",
		        ftype: 'groupingsummary'
		    }],
	initComponent: function() {
		this.columns = [{
			header: '序号',
			align: 'center',
//			flex: 1,
			width: 80,
			dataIndex: 'item_id'
			},{
			header: '零件类型名称',
			align: 'left',
			flex: 1,
			dataIndex: 'part_name'
		},{
			header: '零件规格',
			align: 'center',
			flex: 1,
			dataIndex: 'part_spec'
		},{
			header: '数量',
			align: 'right',
			flex: 1,
			dataIndex: 'part_qty',
			editor : {
				allowBlank : true,
				xtype : 'numberfield',
				
				minValue : 1,
				maxValue : 10000,
				step : 1,
				allowDecimals:false,  //不允许输入小数
			    nanText:"请输入有效数字", //无效数字提示
			    allowNegative:false       //不允许输入负数
			}
		},{
			header: '备注',
			align: 'center',
			flex: 2,
			dataIndex: 'part_desc'
		}];
		this.callParent(arguments);
	}
})