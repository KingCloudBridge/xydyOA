Ext.define('XYDYOA.view.financial.RemitClaimList', {
	extend : 'Ext.grid.Panel',
	alias : 'widget.remitclaimlist',
	region : 'south',
	columnLines : true,
	height : 200,
	store : 'RemitClaim',
	tbar: [{
			xtype: 'button', 
			text: '撤销认领',
			hidden:false,
			action: 'cancelClaim'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'RemitClaim',
	        displayInfo: true
    }],
	features: [{ftype: 'summary'}],
	initComponent : function() {
		this.columns = 
			[{
				header : "回款单号",
				dataIndex : 'claim_id',
				width : 60,
				align : 'center'
			},
				{
				header : "原始单号",
				dataIndex : 'remit_id',
				width : 80,
				align : 'center',
				editor: {}
			},{
				header : "认领金额",
				dataIndex : 'claim_amount',
				width : 120,
				align : 'center',
				editor: {xtype:'numberfield'}
			},{
				header : "最终用户",
				dataIndex : 'agency',
				width : 200,
				align : 'center',
				editor: {xtype:'numberfield'}
			},{
				header : "认领人员",
				dataIndex : 'claim_emp',
				width : 100,
				align : 'center',
				editor: {}
			},{
				header : "认领时间",
				dataIndex : 'claim_time',
				width : 200,
				align : 'center',
				editor: {}
			},{
				header : "摘要",
				dataIndex : 'remark',
				width : 400,
				align : 'center',
				editor: {}
			},{
				header : "认领状态",
				dataIndex : 'claim_status',
				width : 200,
				align : 'center',
				editor: {},
				renderer : function(value) {
					switch (value) {
					case '0':
						return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">已认领</sapn>';
					case '1':
						return '<span style = "color : red; font-weight : bold;font-size:15px;">已确认</sapn>';
					default:
						return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
					}
				}
			}]
		this.callParent(arguments);
	}
})