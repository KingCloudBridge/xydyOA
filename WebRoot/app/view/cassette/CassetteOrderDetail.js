/**
 * 药盒订单明细
 */
Ext.define('XYDYOA.view.cassette.CassetteOrderDetail' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.cassetteorderdetail',
	region : 'center',
	columnLines : true,
	height:330,
//	layout:'fit',
//	width:'100%',
//	resizable: false,
	maximized : true,
	frame : true,
	store : 'CassetteOrderDetail',
	plugins : [
				Ext.create('Ext.grid.plugin.CellEditing',{
					clicksToEdit : 1, // 设置单击单元格编辑
					autoCancel : false,
				})
			],
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'CassetteOrderDetail', 
			displayInfo: true 
			}],	
		selType : "checkboxmodel",
		selModel : {
				injectCheckbox : 0,// 在第几列
				mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
				checkOnly : false// 只能通过checkbox选择
			},
	    features: [{
			id: 'summary',
	        ftype: 'summary',        
	        showSummaryRow:true  //默认 不显示
	    }],
		initComponent: function() {
        this.columns = [{
				header : "申请药品",
				dataIndex : 'req_drug_name',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1
        	},{
				header : "申请厂家",
				dataIndex : 'req_manuf_name',
				align : 'left',
				renderer:function(value){
            	if (value != null)
                return "<span style=font-size:12px;>" + value + "</span>";
            	},
				flex : 2
        	},{
				header : "申请规格",
				dataIndex : 'req_drug_spec',
				align : 'left',
				renderer:function(value){
            	if (value != null)
                return "<span style=font-size:12px;>" + value + "</span>";
            	},
				flex : 1
        	
        	},{
	        	header : "药品编号",
				dataIndex : 'drug_code',
				align : 'left',
				flex : 0.8,
				renderer : function(value, cellmeta, record, rowIndex, columnIndex, store) {
        			var repeat = record.data.repeat;
        			if (repeat == 1){
        				return "<span style='font-size:12px;color:red;font-weight:bold'>"+value+"</span>";
        			}else{
        				if (value != null)
        				return "<span style='font-size:12px;'>"+value+"</span>";
        			}}
	        },{
	        	header : "商用名",
				dataIndex : 'drug_goodsname',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1
				
	        },{
	        	header : "通用名",
				dataIndex : 'drug_name',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1
	        
	        },{
				header : "规格",
				dataIndex : 'drug_spec',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.6
	        },{
	        	header : "厂家",
				dataIndex : 'manufacture',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1.5			
	        },{
				header : "数量",
				dataIndex : 'case_qty',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.3
	        },{
				header : "单价",
				dataIndex : 'cas_price',
				align : 'left',
                summaryType: 'sum',
                editable:true,
    			editor : {
    				xtype:'textfield'
    			},
				summaryRenderer: function(value, summaryData, dataIndex) {
					return Ext.String.format('总计：{0}', value); 
	        	},
//				renderer:function(value){
//	        	if (value != null)
//	            return "<span style=font-size:12px;>" + value + "</span>";
//	        	},
				flex : 0.3
	        },{
	        	hidden: true,
	        	header : "药样数",
				dataIndex : 'drug_sample',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.7
	        },{
				header : "高低杯",
				dataIndex : 'cup',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.7
	        },{
				header : "羽根",
				dataIndex : 'vane',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.7
	        },{
				header : "杯号",
				dataIndex : 'slidingholder',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.7
	        },{
				header : "下出口",
				dataIndex : 'tip',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.7
	        },{
				header : "挡片",
				dataIndex : 'partition_plate',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 0.7
	        },{
				header : "挡片高度",
				dataIndex : 'ppheight',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1
	        },{
				header : "十转标志",
				dataIndex : 'rpm',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1
	        },{
				header : "剪短",
				dataIndex : 'gue_flag',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1
	        },{
				header : "处理结果",
				dataIndex : 'cas_result',
				align : 'left',
				flex : 1,
				editor : {
					xtype : 'combo',
					name : 'cas_result',
					queryDelay : 300,
					triggerAction : 'all',
					store : new Ext.data.SimpleStore({
						fields : ['code', 'name'],
						data : [['1', '可以制作'], ['2', '需要药样'], ['3', '下批制作'], ['4', '不能制作'], ['5', '制作完成']]
					}),
					valueField : 'code',
					displayField : 'name',
					editable : false,
					queryMode : 'local'
				},
				renderer : function(value) {
					switch (value) {
					case "1":
//						return "可以制作 ";
						return "<span style='font-size:12px;'>可以制作</sapn>";
					case "2":
//						return "需要药样";
						return "<span style='font-size:12px;'>需要药样</sapn>";
					case "3":
//						return "下批制作 ";
						return "<span style='font-size:12px;'>下批制作</sapn>";
					case "4":
//						return "不能制作 ";
						return "<span style='font-size:12px;'>不能制作</sapn>";
					case "5":
//						return "制作完成 ";
						return "<span style='font-size:12px;'>制作完成</sapn>";
				}
			}
	        },{
				header : "发货状态",
				dataIndex : 'ship_status',
				align : 'left',
				flex : 1,
				editor : {
					xtype : 'combo',
					name : 'ship_status',
					queryDelay : 300,
					triggerAction : 'all',
					store : new Ext.data.SimpleStore({
						fields : ['code', 'name'],
						data : [['0', '未装配'], ['1', '已装配'],['2','发货完成']]
					}),
					valueField : 'code',
					displayField : 'name',
					editable : false,
					queryMode : 'local'
				},
				renderer : function(value) {
					switch (value) {
					case "0":
						return "<span style='font-size:12px;color:red;font-weight:bold'>未装配</sapn>";
					case "1":
					    return "<span style='font-size:12px;color:green;font-weight:bold'>已装配</sapn>";
					case "2":
						return "发货完成 ";
					}
			}
	        },{
				header : "颜色",
				dataIndex : 'cas_code',
				align : 'left',
				flex : 0.8,
				renderer : function(value) {
					switch (value) {
					case "L":
						return "<span style='font-size:12px;color:blue'>蓝色</sapn>";
					case "Z":
						return "棕色";
					}
			}
	        },{
	        	header : "CasId",
				dataIndex : 'cas_id',
				align : 'left',
				renderer:function(value){
	        	if (value != null)
	            return "<span style=font-size:12px;>" + value + "</span>";
	        	},
				flex : 1.5
	        
	        }];
        this.callParent(arguments);
    }
});
