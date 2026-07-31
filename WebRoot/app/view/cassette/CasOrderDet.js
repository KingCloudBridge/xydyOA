/**
 * 药盒订单明细
 */
Ext.define('XYDYOA.view.cassette.CasOrderDet' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.casorderdet',
	region : 'center',
	layout : 'fit',
	resizable : true,
//	columnLines : false,
//	width : '100%',
	height:300,
//	scroll : true,
	frame : true,
	maximized : true,
	store : 'CassetteOrderDetail',
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'CassetteOrderDetail', 
			displayInfo: true
			}],	
		selModel: {selType:'checkboxmodel' }, 	
    initComponent: function() {
			 this.columns = [{
					header : "工程师提供",
					dataIndex : 'req_drug_name',
					align : 'left',
					flex : 0.8
	        	},{
		        	header : "药品编号",
					dataIndex : 'drug_code',
					align : 'left',
					flex : 0.7			
		        },{
					header : "药盒数",
					dataIndex : 'case_qty',
					align : 'left',
					flex : 0.6
		        },{
					header : "是否付费",
					dataIndex : 'fee_type',
					align : 'left',
					renderer : function(value) {
						switch (value) {
						case "0":
							return "免费";
						case "1":
							return "<span style='color:red;font-weight:bold'>收费</sapn>";
						}
				}
		        },{
					header : "药品通用名",
					dataIndex : 'drug_name',
					align : 'left',
					flex : 1.2
		        },{
		        	header : "药品商用名",
					dataIndex : 'drug_goodsname',
					align : 'left',
					flex : 1.2
		        },{
					header : "规格",
					dataIndex : 'drug_spec',
					align : 'left',
					flex : 0.7
		        },{
		        	header : "厂家",
					dataIndex : 'manufacture',
					align : 'left',
					flex : 1.8			
		        },{
		        	header : "药样数量",
					dataIndex : 'drug_sample',
					align : 'left',
					flex : 0.7
		        },{
					header : "高低杯",
					dataIndex : 'cup',
					align : 'left',
					flex : 0.6
		        },{
					header : "羽根",
					dataIndex : 'vane',
					align : 'left',
					flex : 0.4
		        },{
					header : "杯号",
					dataIndex : 'slidingholder',
					align : 'left',
					flex : 0.4
		        },{
					header : "下出口",
					dataIndex : 'tip',
					align : 'left',
					flex : 0.6
		        },{
					header : "挡片",
					dataIndex : 'partition_plate',
					align : 'left',
					flex : 0.4
		        },{
					header : "挡片高度",
					dataIndex : 'ppheight',
					align : 'left',
					flex : 0.7
		        },{
					header : "十转标志",
					dataIndex : 'rpm',
					align : 'left',
					flex : 0.7
		        },{
					header : "剪短",
					dataIndex : 'gue_flag',
					align : 'left',
					flex : 0.7
		        },{
					header : "药盒处理结果",
					dataIndex : 'cas_result',
					align : 'left',
					renderer : function(value) {
						switch (value) {
						case "1":
							return "可以制作";
						case "2":
							return "需要药样";
						case "3":
							return "下批制作";
						case "4":
							return "不能制作";
						case "5":
							return "制作完成";
						}
				}
		        },{
					header : "药盒装配状态",
					dataIndex : 'ship_status',
					align : 'left',
					renderer : function(value) {
						switch (value) {
						case "0":
							return "<span style='color:red;font-weight:bold'>未装配</sapn>";
						case "1":
						    return "<span style='color:green;font-weight:bold'>已装配</sapn>";
						case "2":
							return "发货完成 ";
						}
				}
		        },{
		        	header:"药盒颜色",
		        	dataIndex : 'cas_code',
		        	align : 'left',
		        	flex : 1,
		        	value:'L',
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
