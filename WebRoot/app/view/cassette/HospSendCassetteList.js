/**
 * 药盒订单详情
 */
Ext.define('XYDYOA.view.cassette.HospSendCassetteList' ,{
    extend: 'Ext.grid.Panel',
    title: '药盒发放记录',
    alias : 'widget.hospsendcassettelist',
    region : 'south',
	columnLines : true,
	frame : true,
	height : 260,
	store : 'HospSendCassette',
	tbar: [{
		xtype: 'panel',
		frame : true,
		items:[{
					xtype: 'form',
					frame : true,
					layout: {
					        type: 'table',
					        columns: 6
					    },
					items:[		       
						{
							xtype : 'datefield',
							name : 'date_start',
							fieldLabel : '开始日期',
							format : 'Y-m-d',
							editable : false
						}, {
							xtype : 'datefield',
							name : 'date_end',
							fieldLabel : '截止日期',
							format : 'Y-m-d',
							editable : false
						},{
							xtype: 'button', 
							text: '查询',
							action: 'querySendCssetteList',
							width : 60
						},{
							xtype: 'button', 
							text: '重置',
							action: 'reset',
							width : 60
					    },{
							xtype: 'button', 
							text: '导出Excel',
							action: 'outputShipDetail',
							width : 60
					    }]
			 }]
		}],
		selModel: {selType:'checkboxmodel' }, 	
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'HospSendCassette', 
			displayInfo: true 
			}],	
    initComponent: function() {
        this.columns = [{
			header : "订单号",
			dataIndex : 'a_link_no',
			align : 'center',
			flex : 1
        },{
			header : "发货/返回日期",
			dataIndex : 'b_order_date',
			align : 'center',
			flex : 1
        },{
			header : "发货/返回状态",
			dataIndex : 'f_name',
			align : 'center',
			flex : 1
        },{
			header : "药盒数量",
			dataIndex : 'a_cas_qty',
			align : 'center',
			flex : 1
        },{
//			header : "药盒类型",
//			dataIndex : 'c_cassette_color',
//			align : 'center',
//			flex : 1
//			
			header : "药盒颜色",
			dataIndex : 'c_cassette_color',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case "L":
					return "<span style='color:blue;'>蓝色药盒</sapn>";
				case "Z":
					return "<span style='color:brown;'>棕色药盒</sapn>";
				}
			}
			
			
        }];
        this.callParent(arguments);
    }
});
