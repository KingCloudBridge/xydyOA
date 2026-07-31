/**
 * 合同通知明细视图
 * 
 * @author Bridge
 * @2015-10-30 14:23:44
 */
Ext.define('XYDYOA.view.approve.ContractNotifyInfo', {
	extend : 'Ext.window.Window',
	alias : 'widget.contractnotifyinfo',
	title : '<span class="commoncss">合同通知明细</span>',
	layout : 'fit',
	width : 600,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	contractcode : '',
	initComponent : function() {
		this.items = [{
			xtype : 'grid',
			store: 'ContractNotifyInfo',
			region : 'center',
			bbar : [ {
				xtype : 'pagingtoolbar',
				store: 'ContractNotifyInfo',
				displayInfo : true
			} ],
			columns : [ {
				xtype : 'gridcolumn',
				dataIndex : 'contract_code',
				header : '合同ID',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'notify_date',
				header : '提醒时间',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'notify_info',
				header : '提醒内容',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'notify_times',
				header : '提醒次数',
				sortable : true,
				flex : 1
			} ]
		}], this.buttons = [ {
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});
