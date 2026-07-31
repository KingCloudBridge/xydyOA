/**
 * 零件出入库汇总
 * 
 * @author Pumbaa
 * @2016年7月28日14:05:33
 */
Ext.define('XYDYOA.view.part.YhPartInOutCollectWin', {
	extend : 'Ext.window.Window',
	alias : 'widget.yhpartinoutcollectwin',
	title : '<span class="commoncss">零件出入库汇总</span>',
	layout : 'fit',
	width : 800,
	height : 400,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	tbar : [ {
		xtype : 'datefield',
		name : 'query_year',
		fieldLabel : '查询日期',
		format : 'Y',
		labelWidth : 65,
		colspan : 2,
		value : new Date(GetDateStr(1)),
		width : 230
	}, {
//		xtype : 'datefield',
//		name : 'end_date',
//		fieldLabel : '截止日期',
//		format : 'Y-m-d',
//		labelWidth : 65,
//		colspan : 2,
//		value : new Date(GetDateStr(1)),
//		width : 230
//	}, {
		xtype : 'button',
		text : '查询',
		action : 'query'
	}, {
		xtype : 'button',
		text : '重置',
		action : 'reset'
	},{
		xtype : 'button',
		text : '打印',
		action : 'print'
	} ,{
		xtype : 'button',
		text : '导出',
		action : 'output'
	} ],
	initComponent : function() {
		this.items = [ {
			xtype : 'grid',
			store : 'YhPartInOutCollect',
			region : 'center',
			selType : "checkboxmodel",
			// selModel : {
			// injectCheckbox : 0,// 在第几列
			// mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
			// checkOnly : false// 只能通过checkbox选择
			// },
			// tbar: [{
			// xtype : 'label',
			// text : ''
			// }, {
			// xtype: 'combobox',
			// fieldLabel: '',
			// name: 'voucherid',
			// queryMode: 'local',
			// store : 'CboVoucherIdListByAgencyId',
			// displayField: 'name',
			// valueField: 'code',
			// editable : false
			// }],
			bbar : [ {
				xtype : 'pagingtoolbar',
				store : 'YhPartInOutCollect',
				displayInfo : true
			} ],
			columns : [ {
				xtype : 'gridcolumn',
				dataIndex : 'part_code',
				header : '零件编码',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'part_name',
				header : '零件名称',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'part_spec',
				header : '零件规格',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '1_in',
				header : '1月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '1_out',
				header : '1月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '2_in',
				header : '2月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '2_out',
				header : '2月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '3_in',
				header : '3月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '3_out',
				header : '3月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '4_in',
				header : '4月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '4_out',
				header : '4月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '5_in',
				header : '5月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '5_out',
				header : '5月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '6_in',
				header : '6月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '6_out',
				header : '6月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '7_in',
				header : '7月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '7_out',
				header : '7月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '8_in',
				header : '8月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '8_out',
				header : '8月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '9_in',
				header : '9月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '9_out',
				header : '9月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '10_in',
				header : '10月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '10_out',
				header : '10月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '11_in',
				header : '11月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '11_out',
				header : '11月出',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '12_in',
				header : '12月入',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : '12_out',
				header : '12月出',
				sortable : true,
				flex : 1
			} ]
		} ]

		this.callParent(arguments);
	}
});
// 用于获得昨天前天
function GetDateStr(AddDayCount) {
	var dd = new Date();
	dd.setDate(dd.getDate() - AddDayCount);// 获取AddDayCount天前的日期
	return dd;
}