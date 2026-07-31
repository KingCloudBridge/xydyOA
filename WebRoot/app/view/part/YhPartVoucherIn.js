Ext.define('XYDYOA.view.part.YhPartVoucherIn',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhpartvoucherin',
//	title: '<span class="commoncss">零件入库</span>',
	region: 'center',
	columnLines: true,
	height: 380,
	frame: true,
	store: 'YhPartVoucherIn',
	tbar: [{
			xtype : 'buttongroup',
					columns : 8,
					floatable : true,
					defaults : {
						scale : 'small',
						align: 'left',
						height: 25,
						labelAlign : 'right',
						width : 120
					},
			bodyPadding : 5,
			frame : true,

			items : [{
				xtype: 'button',
				text: '刷新',
				iconCls: 'refresh',
				action: 'refresh'
			},{
				xtype: 'button',
				text: '新建入库单',
				iconCls: 'add',
				action: 'add'
			},{
				xtype: 'button',
				text: '修改入库单',
				iconCls: 'edit',
				action: 'update'
			},{
				xtype: 'button',
				text: '删除入库单',
				iconCls: 'delete1',
				action: 'del'
			},{
				xtype: 'button',
				text: '确认入库单',
				iconCls : 'key',
				action: 'affirm'
			},{
				xtype: 'button',
				text: '打印零件入库单',
				iconCls : 'preb_print1',
				colspan : 3,
				action: 'print'
//			},{
//				colspan : 2
			},{
				xtype: 'datefield',
				name: 'ks_date',
				fieldLabel: '开始日期',
				format: 'Y-m-d',
				labelWidth : 65,
				colspan : 2,
				value: new Date(GetDateStr(1)),
				width : 230
			},{
				xtype: 'datefield',
				name: 'jz_date',
				fieldLabel: '截止日期',
				format: 'Y-m-d',
				labelWidth : 65,
				colspan : 2,
				value: new Date(),
				width : 230
			},{
//				xtype: 'textfield',
//				name: 'confirm_type',
//				fieldLabel: '审核状态',
				labelWidth : 65,
				colspan : 2,
				width : 230,
				xtype: 'combo',
				name: 'confirm_type',
				fieldLabel: '审核状态',
				minChars : 6,
				queryDelay: 300,
				triggerAction: 'all',
				store: new Ext.data.SimpleStore({
							fields: ['code', 'name'],
							data: [['0', '未审核'], ['1', '审核']
									,['','全部']
									]
				}),
				valueField : 'code',
				displayField : 'name',
				forceSelection : true,
				editable: false,
//				typeAhead : true,
				queryMode : 'local'
			},{
				xtype: 'button',
				text: '查询',
				iconCls : 'query',
				action: 'query'
			},{
				xtype: 'button',
				text: '重置',
				iconCls : 'reset',
				action: 'reset'
			}]
	}],
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhPartVoucherIn',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: '零件入库单编号',
			align: 'left',
//			flex: 1,
			width: 140,
			dataIndex: 'part_voucher_no'
		},{
			header: '入库时间',
			align: 'center',
			flex: 1,
			dataIndex: 'part_voucher_date',
			renderer : function(value) {
						if (value != null){
						 return Ext.Date.format(new Date(value),"Y-m-d H:i:s");
						} else {
							return '';
						}
					}
		},{
			header: '入库类型',
			align: 'left',
			flex: 1,
			dataIndex: 'acct_name',
			renderer: function(value) {
				return "<span style='font-weight:bold'>"+value+"</sapn>";
			}
		},{
			header: '备注',
			align: 'center',
			flex: 2,
			dataIndex: 'remark'
		},{
			header: '审核状态',
			align: 'center',
			flex: 1,
			dataIndex: 'confirm_flag',
			renderer: function(value) {
				switch(value)
				{
					case '1':
						return "<span style='color:green;font-weight:bold'>审核</sapn>";
						break;
					default:
						return "<span style='color:red;font-weight:bold'>未审核</sapn>";
				}
			}
			
		}];
		this.callParent(arguments);
	}
});

//用于获得昨天前天
function GetDateStr(AddDayCount) {
      var dd = new Date();
      dd.setDate(dd.getDate()-AddDayCount);//获取AddDayCount天前的日期
//	  dd.setHours(9);
//	  dd.setMinutes(0);
//	  dd.setSeconds(0);
	  return dd;
}