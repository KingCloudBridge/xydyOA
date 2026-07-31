Ext.define('XYDYOA.view.material.ShipPdfList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.shippdflist',
	region : 'east',
	width : 300,
	layout : 'fit',
	columnLines : true,
	frame : true,
	store : 'MShipPdf',
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   items:[ {
						xtype: 'button', 
						text: '上传附件',
						action: 'uploadShipPdf'
					  },{
						xtype: 'button', 
						text: '查看附件',
						action: 'queryShipPdf'
					  },{
						xtype: 'button', 
						text: '删除附件',
						action: 'delShipPdf'
					  },{
						xtype: 'button', 
						text: '下载附件',
						action: 'downShipPdf'
					}]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
							header : "文件",
							dataIndex : 'file_name',
							width : 200,
							align : 'center',
							renderer : function(value) {
				        		var result = value.substring(value.lastIndexOf('/')+1,value.length)
				        		return "<span style = 'color : red; font-weight : bold;font-size:15px;'>"+result+"</sapn>";
							}
				        }];
        this.callParent(arguments);
	}
});
