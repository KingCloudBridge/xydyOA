Ext.define('XYDYOA.view.material.InvoiceList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.invoicelist',
	region : 'east',
	width : 400,
	layout : 'fit',
	columnLines : true,
	frame : true,
	store : 'MInvoice',
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
							header : "发票号",
							dataIndex : 'invoice_no',
							width : 100,
							align : 'center'
				        },{
							header : "开票金额",
							dataIndex : 'money',
							width : 100,
							align : 'center'
				        },{
							header : "开票时间",
							dataIndex : 'invoice_time',
							width : 160,
							align : 'center'
				        },{
							header : "发生时间",
							dataIndex : 'occur_time',
							width : 160,
							align : 'center'
				        }];
        this.callParent(arguments);
	}
});
