/**
 * 合同付款信息明细
 * 
 * @author Bridge
 * @2015-11-11 14:23:44
 */
Ext.define('XYDYOA.view.approve.ContractPayRecordList', {
	extend : 'Ext.window.Window',
	alias : 'widget.contractpayrecordlist',
	title : '<span class="commoncss">首付款到账确认</span>',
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
			store: 'ContractPayRecordList',
			region : 'center',
            features: [{
                ftype: 'summary'
            }],
			bbar : [ {
				xtype : 'pagingtoolbar',
				store: 'ContractPayRecordList',
				displayInfo : true
			} ],
			columns : [ {
				xtype : 'gridcolumn',
				dataIndex : 'contract_code',
				header : '合同ID',
				sortable : true,
				flex : 1,
				hidden : true
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'pay_id',
				header : '付款ID',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'pay_date',
				header : '付款日期',
				sortable : true,
				flex : 2
			},{
				xtype : 'gridcolumn',
				dataIndex : 'pay_amount',
				header : '金额',
				sortable : true,
				align : 'right',
				summaryType: 'sum',
				summaryRenderer: function(value){   
	            return '<span  style="font-weight:bold">合计：</span>'+value   
	       		},   
				flex : 2
			},{
				xtype : 'gridcolumn',
				dataIndex : 'pay_rate',
				header : '付款比例',
				sortable : true,
				flex : 1
			},{
				xtype : 'gridcolumn',
				dataIndex : 'pay_desc',
				header : '描述',
				sortable : true,
				flex : 2
			}]
		}], this.buttons = [ {
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});
