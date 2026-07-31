/**
 * 药盒订单详情
 */
Ext.define('XYDYOA.view.cassette.CassetteOrderInfo' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.cassetteorderinfo',
	region : 'center',
	columnLines : true,
	height:380,
	frame : true,
	store : 'CasOrderInfo',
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
				text: '新建订单',
				action: 'addCassetteOrderpInfo',
				width :70
			  },{
				xtype: 'button', 
				margin:5,
				text: '修改订单',
				action: 'updateCasOrder',
				width : 70
			  },{
				xtype: 'button', 
				margin:5,
				text: '生成药样订单',
				action: 'createOrder',
				width : 85
			  },{
				xtype: 'button', 
				margin:5,
				text: '删除订单',
				action: 'delCasOrderInfo',
				width : 70
			  }, {
				xtype: 'button', 
				margin:5,
				text: '审核订单',
				action: 'confirm',
				width : 70
			  },{
				xtype: 'button', 
				margin:5,
				text: '取消审核',
				action: 'cancle',
				width : 70
				 },{
			    xtype: 'button', 
			    margin:5,
				text: '查看订单详情',
				action: 'showAuthAttachment',
			  },{
				xtype: 'button', 
				margin:5,
			    text: '查看医院药盒',
				action: 'showHospCas',
					  
			 },{
				xtype: 'button', 
				margin:5,
				text: '打印订单',
				action: 'print',	  
			},{
				xtype: 'button', 
				margin:5,
				text: '导出订单',
				action: 'export',	  
			},{
				xtype: 'form',
				frame : true,
				layout: {
			    type: 'table',
			        columns:9
				    },
			    defaults : {width : 150,labelWidth : 60,labelAlign : 'right'},
				items:[{
					xtype : 'selector',
					name : 'hosp_code_ref',
					fieldLabel : '医院',
					hiddenName : 'hosp_code',
					store : Ext.create('XYDYOA.store.AgencyData'),
					labelWidth : 40
				},{
					xtype : 'datefield',
					name : 'order_bdate',
					fieldLabel : '开始日期',
					format : 'Y-m-d H:i:s',
					editable : false,
					
				}, {
					xtype : 'datefield',
					name : 'order_edate',
					fieldLabel : '截止日期',
					format : 'Y-m-d H:i:s',
					editable : false
				},{
				xtype: "combo",
				   fieldLabel: "订单状态",
				   vertical: false,
				   name:'order_status',
				   store: Ext.create('Ext.data.Store', {
		           fields: ['value', 'name'],
		           data: [
		                  {"value":"0","name":"未装配"},
//		                  {"value":"1","name":"正在装配"},
		                  {"value":"2","name":"装配中"},
		                  {"value":"3","name":"部分发货"},
		                  {"value":"4","name":"完成"},
		                  {"value":"5","name":"已装配"},
		                  {"value":"6","name":"过程中"}
		                 ]
		           	}),
		               displayField: 'name',
				       valueField: 'value',
				       labelWidth : 80,
				       typeAhead:false,
				       editable:false,
			           value:'6'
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
//			        {"value":"2","name":"已作废"},
			               ]
			         }),
			         displayField: 'name',
					 valueField: 'value',
					 labelWidth : 80,
					 typeAhead:false,
					 editable:false
					 },{
						xtype: "combo",
						   fieldLabel: "制单人",
						   vertical: false,
						   name:'form_emp',
						   store: Ext.create('Ext.data.Store', {
				           fields: ['value', 'name'],
				           data: [
				                  {"value":"00069","name":"张云"},
				                  {"value":"00071","name":"姜迪"},
				                  {"value":"00086","name":"韩婷婷"},
				                  {"value":"00092","name":"赵阿红"}
				                 ]
				           	}),
				               displayField: 'name',
						       valueField: 'value',
						       labelWidth : 80,
						       typeAhead:false,
						       editable:false 
				 },{
					xtype: "combo",
				    fieldLabel: "销售方式",
				    vertical: false,
				    name:'whether_pay',
				    store: Ext.create('Ext.data.Store', {
			        fields: ['value', 'name'],
			        data: [
			        {"value":"0","name":"免费"},
			        {"value":"1","name":"付费"},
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
						width : 60
						 },{
						xtype: 'button', 
						text: '重置',
						action: 'reset',
						width : 60
					  }]
			 }]
		}],
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'CasOrderInfo', 
			displayInfo: true
			}],	
		selModel: {selType:'checkboxmodel' }, 	
    initComponent: function() {
        this.columns = [{
			header : "订单编号",
			dataIndex : 'order_no',
			flex : 0.9,
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			align : 'left'
        },{
        	hidden: true,
			header : "项目名称",
			dataIndex : 'prj_name',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 1
        },{
			header : "医院",
			dataIndex : 'hosp_name',
			align : 'left',
			hiddenName : 'hosp_code',
			flex : 1.5,
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
        },{
        	hidden: true,
			header : "机器类型",
			dataIndex : 'machine_type',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 1
        },{
			header : "机器数",
			dataIndex : 'machine_qty',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 0.4
        },{
			header : "颜色",
			dataIndex : 'cas_code',
			align : 'left',
			flex : 0.4,
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			renderer : function(value) {
				switch (value) {
				case "L":
					return "<span style='color:blue;font-size:12px;'>蓝色</sapn>";
				case "Z":
					return "<span style='font-size:12px;'>棕色</sapn>";
				}
		}
        },{
			header : "类型",
			dataIndex : 'order_type',
			align : 'left',
			flex : 0.4,
			renderer : function(value) {
				switch (value) {
				case "0":
					return "<span style='font-size:12px;color:red;font-weight:bold'>首批</sapn>";
				case "1":
					return "<span style='font-size:12px;'>增订</sapn> ";
				}
		}
        },{
			header : "药盒数",
			dataIndex : 'qty',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 0.4
        },{
			header : "订单日期",
			dataIndex : 'order_date',
			align : 'left',
			
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 0.9
        },{
			header : "订单人",
			dataIndex : 'order_emp_name',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 0.6
        },{
			header : "药样提供日期",
			dataIndex : 'drug_sample_date',
			align : 'left',
//			format : 'Y-m-d',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 0.9
        },{
//        	hidden: true,
			header : "药样数",
			dataIndex : 'drug_sample',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 0.4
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
			header : "审核状态",
			dataIndex : 'confirm_flag',
			align : 'left',
			flex : 0.6,
//			renderer:function(value){
//            return "<span style=font-size:10px;>" + value + "</span>";
//     },
			renderer : function(value) {
			switch (value) {
			case '0':
				return "<span style='font-size:12px;color:red;font-weight:bold'>未审核</sapn>";
			case '1':
				return "<span style='font-size:12px;color:green;font-weight:bold'>已审核</sapn>";
//			case '2':
//				return "<span style='color:brown;font-weight:bold'>已取消</sapn>";
//			default:
//				return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
			}
		}
        },{
			header : "订单状态",
			dataIndex : 'order_status',
			align : 'left',
			flex : 0.6,
//			renderer:function(value){
//            return "<span style=font-size:10px;>" + value + "</span>";
//     },
			renderer : function(value) {
				switch (value) {
				case '0':
					return "<span style='font-size:12px;color:red;font-weight:bold'>未装配</sapn>";
//				case '1':
//					return "<span style='color:#7B68EE;font-weight:bold'>装配中</sapn>";
				case '2':
					return "<span style='font-size:12px;color:#5F9EA0;font-weight:bold'>装配中</sapn>";
				case '3':
					return "<span style='font-size:12px;color:#6F00D2;font-weight:bold'>部分发货</sapn>";
				case '4':
					return "<span style='font-size:12px;color:#4F4F4F;font-weight:bold'>完成</sapn>";
				case '5':
					return "<span style='font-size:12px;color:#8f4586;font-weight:bold'>已装配</sapn>";
				}
		}
        },{
			header : "制单人",
			dataIndex : 'from_name',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
        	},
			flex : 0.6
        },{
			header : "预计发货日期",
			dataIndex : 'plan_ship_date',
			align : 'left',
//			format : 'Y-m-d',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 0.9
        },{
			header : "实际发货日期",
			dataIndex : 'real_ship_date',
			align : 'left',
			format : 'Y-m-d',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
        	},
			flex : 0.9
        },{
			header : "备注",
			dataIndex : 'remark',
			align : 'left',
			renderer:function(value){
        	if (value != null)
            return "<span style=font-size:12px;>" + value + "</span>";
     },
			flex : 1
        }];
        this.callParent(arguments);
    }
});
