Ext.define('XYDYOA.view.cassette.YhCassetteShipOrderList',{
	extend: 'Ext.grid.Panel',
	title: '<span class="commoncss">可出库订单详情</span>',
	alias: 'widget.yhcassetteshiporderlist',
   region: 'east',
   width: 600,
//   height : '50%',
	frame: true,
	store: 'YhCassetteShipOrder',
	selType: 'checkboxmodel' , 	
	selModel: { 
		injectCheckbox : 0,// 在第几列
		mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
		checkOnly : false// 只能通过checkbox选择
	},
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhCassetteShipOrder',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
			header: 'req_id',
			align: 'right',
			flex: 1,
			dataIndex: 'req_id',
			hidden :true
		},{
			header: '装配单内部号',
			align: 'left',
			flex: 1.5,
			dataIndex: 'asm_id',
			hidden : true
		},{
			header: '订单编号',
			align: 'left',
			flex: 1.5,
			dataIndex: 'order_no'
		},{
			header: '订单确认时间',
			align: 'left',
			flex: 1.3,
			dataIndex: 'confirm_date'
		},{
			header: 'hosp_code',
			align: 'right',
			flex: 1,
			dataIndex: 'hosp_code',
			hidden : true
		},{
			header: '医院',
			align: 'left',
			flex: 2,
			dataIndex: 'agency_name'
		},{
			header: 'cas_code',
			align: 'center',
			flex: 1,
			dataIndex: 'cas_code',
			hidden : true
		},{
			header: '药盒颜色',
			align: 'center',
			flex: 1,
			dataIndex: 'cassette_name',
			renderer : function(value) {
				switch (value) {
				case "蓝色药盒":
					return "<span style='color:blue;'>蓝色药盒</sapn>";
				case "棕色药盒":
					return "<span style='color:brown;'>棕色药盒</sapn>";
				}
			}
		},{
			header: '备注',
			align: 'left',
			flex: 1,
			dataIndex: 'remark'
		}];
		this.callParent(arguments);
	}
})