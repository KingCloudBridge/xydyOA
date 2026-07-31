/**
 * 药盒装配汇总
 * 
 * @author Bridge
 * @2016年9月8日10:45
 */
Ext.define('XYDYOA.view.cassette.YhCassetteAssembleCollectDetailWin', {
	extend : 'Ext.window.Window',
	alias : 'widget.yhcassetteassemblecollectdetailwin',
	title : '<span class="commoncss">药盒装配汇总明细</span>',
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
		xtype : 'displayfield',
		name : 'year',
		fieldLabel : '年份'
	}, {
		xtype : 'displayfield',
		name : 'month',
		fieldLabel : '月份'
	},{
		xtype : 'displayfield',
		name : 'agency_name',
		fieldLabel : '医院'
	}],
	initComponent : function() {
		this.items = [ {
			xtype : 'grid',
			store : 'YhCassetteAssembleCollectDetail',
			region : 'center',
			selType : "checkboxmodel",
			bbar : [ {
				xtype : 'pagingtoolbar',
				store : 'YhCassetteAssembleCollectDetail',
				displayInfo : true
			} ],
			columns : [ {
				xtype : 'gridcolumn',
				dataIndex : 'asm_no',
				header : '装配单号',
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'cas_count',
				header : '药盒数量',
				flex : 1
			}]
		} ]

		this.callParent(arguments);
	}
});