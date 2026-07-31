/**
 * 药盒订单详情
 */
Ext.define('XYDYOA.view.cassette.EditAsmCasOrderInfo' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.editasmcasorderinfo',
	region : 'north',
	columnLines : true,
	height:230,
	frame : true,
	store : 'CasOrderInfo',	
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'CasOrderInfo', 
			displayInfo: true 
			}],	
			selType : "checkboxmodel",
			selModel: { 
				injectCheckbox : 0,// 在第几列
				mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
				checkOnly : false// 只能通过checkbox选择
			},
    initComponent: function() {
        this.columns = [{
			header : "订单编号",
			dataIndex : 'order_no',
			align : 'left',
			flex : 1
        },{
			header : "项目名称",
			dataIndex : 'prj_name',
			align : 'left',
			flex : 1
        },{
			header : "医院",
			dataIndex : 'hosp_name',
			align : 'left',
			hiddenName : 'hosp_code',
			flex : 1
        },{
			header : "机器类型",
			dataIndex : 'machine_type',
			align : 'left',
			flex : 1
        },{
			header : "机器数量",
			dataIndex : 'machine_qty',
			align : 'left',
			flex : 1
        },{
			header : "订单类型",
			dataIndex : 'order_type',
			align : 'left',
			renderer : function(value) {
				switch (value) {
				case "0":
					return "首批";
				case "1":
					return "增订 ";
				}
		}
        },{
			header : "订单日期",
			dataIndex : 'order_date',
			align : 'left',
			flex : 1
        },{
			header : "订单人",
			dataIndex : 'order_emp_name',
			align : 'left',
			flex : 1
        },{
			header : "药样提供日期",
			dataIndex : 'drug_sample_date',
			align : 'left',
			flex : 1
        },{
			header : "药样数量",
			dataIndex : 'drug_sample',
			align : 'left',
			flex : 1
        },{
			header : "是否OEM项目",
			dataIndex : 'whether_oem',
			align : 'left',
			renderer : function(value) {
				switch (value) {
				case "1":
					return "是";
				case "0":
					return "否 ";
				}
		}
        },{
			header : "审核状态",
			dataIndex : 'confirm_flag',
			align : 'left',
			renderer : function(value) {
			switch (value) {
			case '0':
				return "<span style='color:red;font-weight:bold'>未审核</sapn>";
			case '1':
				return "<span style='color:green;font-weight:bold'>已审核</sapn>";
			default:
				return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
			}
		}
        },{
			header : "订单状态",
			dataIndex : 'order_status',
			align : 'left',
			renderer : function(value) {
				switch (value) {
				case "0":
					return "未装配";
				case "1":
					return "正在装配 ";
				case "2":
					return "部分装配完成";
				case "3":
					return "部分发货完成 ";
				case "4":
					return "全部发货完成 ";
				}
		}
        },{
			header : "预计发货日期",
			dataIndex : 'plan_ship_date',
			align : 'left',
			flex : 1
        },{
			header : "备注",
			dataIndex : 'remark',
			align : 'left',
			flex : 1
        }];
        this.callParent(arguments);
    }
});
