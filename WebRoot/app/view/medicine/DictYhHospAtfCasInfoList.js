Ext.define('XYDYOA.view.medicine.DictYhHospAtfCasInfoList', {
	extend: 'Ext.grid.Panel',
	alias: 'widget.dictyhhospatfcasinfolist',
	region: 'center',
	columnLines: true,
	width: '70%',
	height:  380,
	frame: true,
	store: 'DictYhHospAtfCasInfo',
	tbar: [{
		xtype: 'button',
		text: '刷新',
		action: 'refresh'
	},'-',{
		xtype: 'button',
		text: '添加药盒信息',
		action: 'add'
	},'-',{
		xtype: 'button',
		text: '修改药盒信息',
		action: 'update'
	},'-',{
		xtype: 'button',
		text: '删除药盒信息',
		action: 'del'
	}],
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'DictYhHospAtfCasInfo',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns =[{
			header: '药盒类型',
			align: 'right',
			flex: 1,
			dataIndex: 'cas_name'
		},{
			header: '设备类型',
			align: 'right',
			flex: 1,
			dataIndex: 'machine_type'
		},{
			header: '设备台数',
			align: 'right',
			flex: 1,
			dataIndex: 'machine_qty'
	
		},{
			header: '设备配备药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'machine_cas_qty'
		},{
			header: '已发药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'send_cas_qty'
		},{
			header: '已发付费药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'pay_cas_qty'
		},{
			header: '历史已发付费药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'his_pay_cas_qty'
		},{
			header: '返回公司药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'return_cas_qty'
		},{
			header: '医院已有药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'real_cas_qty'
		},{
			header: '历史医院已有药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'his_real_cas_qty'
		},{
			header: '剩余可用药盒数量',
			align: 'right',
			flex: 1,
			dataIndex: 'remain_cas_qty',
			renderer: function(value, metadata, record, rowIndex, colIndex, store){
					var remain_cas_qty = 0;
					remain_cas_qty = record.data.machine_cas_qty - record.data.real_cas_qty;
					  if(remain_cas_qty >= 0) {  
			                return remain_cas_qty;
			            } else {  
			            	 return "<span style='color:red;font-weight:bold'>"+remain_cas_qty+"</span>"; 
			            } 
			}
		},{
			header: '项目名称',
			align: 'center',
			flex: 2,
			dataIndex: 'prop_type',
			renderer: function(value) {
				switch(value)
				{
					case '0':
						return 'xydy项目';
						break;
					case '1':
						return 'OEM';
						break;
					default:
						return '无';
				}
						}
		},{
			header: '经销商代码',
			align: 'center',
			flex: 2,
			dataIndex: 'agency_code'
		},{
			header: '药盒第一次发货时间',
			align: 'center',
			flex: 2,
			dataIndex: 'first_ship_date'
		},{
			header: '药盒最后发货时间',
			align: 'center',
			flex: 2,
			dataIndex: 'last_ship_date'
		},{
			header: '设备备注',
			align: 'center',
			flex: 4,
			dataIndex: 'machine_desc'
		}];
		this.callParent(arguments);
	}
})