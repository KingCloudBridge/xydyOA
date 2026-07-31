Ext.define('XYDYOA.view.material.InStockDeviceList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.instockdevicelist',
	region : 'east',
	width : '30%',
	title : '设备记录',
	layout : 'fit',
	columnLines : true,
	frame : true,
	store : 'MInStockDevice',
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   items:[ {
						xtype: 'button', 
						text: '新增设备',
						action: 'addInStockDevice'
					  },{
						xtype: 'button', 
						text: '删除设备',
						action: 'delInStockDevice'
					   }]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
							header : "名称",
							dataIndex : 'name',
							width : 120,
							align : 'center'
				        },{
							header : "序列号",
							dataIndex : 'serial_number',
							width : 80,
							align : 'center'
				        },{
							header : "规格型号",
							dataIndex : 'spec',
							width : 150,
							align : 'center'
						},{
							header : "数量",
							dataIndex : 'amount',
							width : 60,
							align : 'center',
				            renderer : function(value) {
						        	   return '<span style = "color : red; font-weight : bold;font-size:15px;">'+value+'</sapn>';
							}
						},{
							header : "单位",
							dataIndex : 'unit',
							width : 30,
							align : 'center'
						}];
        this.callParent(arguments);
	}
});
