Ext.define('XYDYOA.view.material.OutStockDetailList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.outstockdetaillist',
	region : 'center',
	layout : 'fit',
	columnLines : true,
	frame : true,
//	store : 'MShipReqDetail',
	store : Ext.create('XYDYOA.store.MShipReqDetail'),
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   defaults: {
					style:{
							marginLeft:'25px',
							background:'#fcfe6ef2'
					}
				},
			   items:[ {
						xtype: 'button', 
						text: '选择出库单',
						action: 'popOutStockWin'
					  },{
						xtype: 'button', 
						text: '下载模板文件',
						action: 'downLoadAttachment'
					  },{
						xtype: 'button', 
						text: '确认出库通知开票',
						action: 'confirmOutStock'
					  },{
						xtype: 'button', 
						text: '导出发货单',
						action: 'exportWord'
					  }]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
							header : "买方",
							dataIndex : 'agency_name',
							width : 300,
							align : 'center'
				        },{
							header : "名称",
							dataIndex : 'alias',
							width : 80,
							align : 'center'
				        },{
							header : "规格型号",
							dataIndex : 'spec',
							width : 150,
							align : 'center'
				        },{
							header : "出库数量",
							width : 80,
							dataIndex : 'amount',
							align : 'center'
				        },{
							header : "单位",
							dataIndex : 'unit',
							width : 40,
							align : 'center'
				        },{
							header : "单据确认",
							dataIndex : 'is_save',
							width : 120,
							align : 'center',
							renderer : function(value) {
								switch (value) {
								case '1':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">已保存待出库</sapn>';
								case '2':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">出库完成</sapn>';
								case 'T':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">临时单据</sapn>';
								default:
									return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
								}
							}
						},{
							header : "批号",
							width : 80,
							dataIndex : 'lot_no',
							align : 'center'
				        }];
        this.callParent(arguments);
	}
});
