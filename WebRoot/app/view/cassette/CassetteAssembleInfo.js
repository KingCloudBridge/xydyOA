/**
 * 药盒订单装配详情
 */
Ext.define('XYDYOA.view.cassette.CassetteAssembleInfo' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.cassetteassembleinfo',
	region : 'center',
	columnLines : true,
	height:130,
	frame : true,
	store : 'CassetteAssembleInfo',
		tbar: [{
		xtype: 'panel',
		frame : true,
		items:[{
				xtype: 'button', 
				margin:5,
				text: '刷新页面',
				action: 'refresh',
				width : 70
			  },{
				xtype: 'button',
				margin:5,
				text: '生成装配表',
				action: 'makeasm',
				width :70
			  },{
				xtype: 'button', 
				margin:5,
				text: '新建装配单',
				action: 'addasm',
				width : 70
			  },{
				xtype: 'button', 
				margin:5,
				text: '导入/添加明细',
				action: 'editasm',
				width : 95
			  },{
				xtype: 'button', 
				margin:5,
				text: '修改装配明细',
				action: 'editasmdetail',
				width : 90
			  },{
				xtype: 'button', 
				margin:5,
				text: '删除装配单',
				action: 'del',
				width : 70
			 },{
				xtype: 'button', 
				margin:5,
				text: '审核装配单',
				action: 'confirm',
				width : 70
			  },{
				xtype: 'button', 
				margin:5,
				text: '取消审核',
				action: 'disconfirm',
				width : 90
			  },{
			    xtype: 'button', 
			    margin:5,
				text: '生成药盒ID',
				action: 'saveCasId',
			  },
//			  {
//				xtype: 'button', 
//				margin:5,
//			    text: '打印标签',
//				action: 'printel',
//						  
//			 },
			 {
				xtype: 'button', 
				margin:5,
			    text: '打印装配单',
				action: 'print',							  
			 },{
				xtype: 'button', 
				margin:5,
				text: '已审批汇总',
				action: 'collect',							  
			 },{
				xtype: 'button', 
				margin:5,
				text: '导出Excel',
				action: 'export',							  
			 },{
				xtype: 'form',
				frame : true,
				layout: {
			        type: 'table',
			        columns: 7
				    },
			    defaults : {width : 200,labelWidth : 70,labelAlign : 'right'},
				items:[{
					xtype : 'selector',
					name : 'hosp_name',
					fieldLabel : '医院',
					hiddenName : 'hosp_code',
					store : Ext.create('XYDYOA.store.AgencyData'),
				},{
					xtype : 'datefield',
					name : 'order_bdate',
					fieldLabel : '开始日期',
					format : 'Y-m-d H:i:s',
					editable : false
				}, {
					xtype : 'datefield',
					name : 'order_edate',
					fieldLabel : '截止日期',
					format : 'Y-m-d H:i:s',
					editable : false
				},{
					xtype: "combo",
				    fieldLabel: "审核状态",
				    vertical: false,
				    name:'confirm_flag',
				    store: Ext.create('Ext.data.Store', {
			        fields: ['value', 'name'],
			        data: [
			        {"value":"0","name":"未审核"},
			        {"value":"1","name":"已审核"},
			               ]
			         }),
			         displayField: 'name',
					 valueField: 'value',
					 labelWidth : 80,
					 typeAhead:false,
					 editable:false 
					 },{
					xtype: 'button', 
					text: '查询',
					action: 'query',
					margin:2,
					width : 60
					 },{
					xtype: 'button', 
					text: '重置',
					action: 'reset',
					margin:2,
					width : 60
				 }]
				 
				
			 }]
		}],
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'CassetteAssembleInfo', 
			displayInfo: true 
			}],	
		selType: 'checkboxmodel' , 	
		selModel: { 
			injectCheckbox : 0,// 在第几列
			mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
			checkOnly : false// 只能通过checkbox选择
		},
    initComponent: function() {
        this.columns = [{
			header : "装配单号",
			dataIndex : 'asm_no',
			align : 'left',
			flex : 1
        },{
			header : "装配类型",
			dataIndex : 'asm_type',
			align : 'left',
			renderer : function(value) {
				switch (value) {
				case "0":
					return "订单装配";
				case "1":
					return "样品装配";
				}
		}
        },{
			header : "医院",
			dataIndex : 'hosp_name',
			align : 'left',
			hiddenName : 'hosp_code',
			flex : 1
        },{
			header : "装配日期",
			dataIndex : 'asm_date',
			align : 'left',
			flex : 1
        },{
			header : "订单编号",
			dataIndex : 'order_no',
			align : 'left',
			flex : 1
        },{
			header : "付费药盒",
			dataIndex : 'whether_pay',
			align : 'center',
			flex : 0.4,
			renderer : function(value) {
				switch (value) {
				case "1":
					return "<span style='font-size:12px;color:#FF8000;font-weight:bold;color:red'>是</sapn>";
				case "0":
					return "否 ";
				}
			}
        },{
			header : "备注",
			dataIndex : 'asm_desc',
			align : 'left',
			flex : 1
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
        }];
        this.callParent(arguments);
    }
});
