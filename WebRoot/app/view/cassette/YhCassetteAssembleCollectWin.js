/**
 * 药盒装配汇总
 * 
 * @author Bridge
 * @2016年7月29日14:05:33
 */
Ext.define('XYDYOA.view.cassette.YhCassetteAssembleCollectWin', {
	extend : 'Ext.window.Window',
	alias : 'widget.yhcassetteassemblecollectwin',
	title : '<span class="commoncss">药盒装配汇总</span>',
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
		name : 'begin_date',
		fieldLabel : '开始日期',
		format : 'Y-m-d',
		labelWidth : 65,
		colspan : 2,
		width : 230
	},{
		xtype : 'datefield',
		name : 'end_date',
		fieldLabel : '截止日期',
		format : 'Y-m-d',
		labelWidth : 65,
		colspan : 2,
		width : 230
	},{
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
	},{
		xtype : 'button',
		text : '导出',
		action : 'output'
	}],
	initComponent : function() {
		this.items = [ {
			xtype : 'grid',
			store : 'YhCassetteAssembleCollect',
			region : 'center',
			selType : "checkboxmodel",
			bbar : [ {
				xtype : 'pagingtoolbar',
				store : 'YhCassetteAssembleCollect',
				displayInfo : true
			} ],
			columns : [ /*{
				xtype : 'gridcolumn',
				dataIndex : 'month',
				header : '月份',
				sortable : true,
				flex : 1
			},*/ {
				xtype : 'gridcolumn',
				dataIndex : 'hosp_code',
				header : '医院代码',
				sortable : true,
				flex : 1,
				hidden : true
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'agency_name',
				header : '医院',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'asm_count',
				header : '装配单数',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'cas_count',
				header : '药盒总数',
				sortable : true,
				flex : 1
			}]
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