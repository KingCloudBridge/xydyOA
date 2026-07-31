/**
 * 药盒订单明细
 */
Ext.define('XYDYOA.view.cassette.CasOrderDrugs' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.casorderdrugs',
	region : 'center',
	layout : 'fit',
	resizable : true,
//	columnLines : false,
//	width : '100%',
	height:540,
//	scroll : true,
	frame : true,
	maximized : true,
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
		selModel: {selType:'checkboxmodel' }, 	
    initComponent: function() {
			 this.columns = [{
				 	header : "CasId",
					dataIndex : 'cas_id',
					align : 'left',
					flex : 1.2,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
			 },{
					header : "工程师提供",
					dataIndex : 'req_drug_name',
					align : 'left',
					flex : 0.8,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
	        	},{
		        	header : "药品编号",
					dataIndex : 'drug_code',
					align : 'left',
					flex : 0.7,
					renderer:function(value){
	            	if (value != null)
	            		return "<span style=font-size:12px;>" + value + "</span>";
	            	}			
		        },{
					header : "药盒数",
					dataIndex : 'case_qty',
					align : 'left',
					flex : 0.6,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "是否付费",
					dataIndex : 'fee_type',
					align : 'left',
					flex : 0.6,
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
					flex : 1.2,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
		        	header : "药品商用名",
					dataIndex : 'drug_goodsname',
					align : 'left',
					flex : 1.2,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "规格",
					dataIndex : 'drug_spec',
					align : 'left',
					flex : 0.7,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
		        	header : "厂家",
					dataIndex : 'manufacture',
					align : 'left',
					flex : 1.8,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}			
		        },{
		        	header : "药样数量",
					dataIndex : 'drug_sample',
					align : 'left',
					flex : 0.7,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "高低杯",
					dataIndex : 'cup',
					align : 'left',
					flex : 0.6,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "羽根",
					dataIndex : 'vane',
					align : 'left',
					flex : 0.4,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "杯号",
					dataIndex : 'slidingholder',
					align : 'left',
					flex : 0.4,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "下出口",
					dataIndex : 'tip',
					align : 'left',
					flex : 0.6,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "挡片",
					dataIndex : 'partition_plate',
					align : 'left',
					flex : 0.4,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "挡片高度",
					dataIndex : 'ppheight',
					align : 'left',
					flex : 0.7,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "十转标志",
					dataIndex : 'rpm',
					align : 'left',
					flex : 0.7,
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}
		        },{
					header : "药盒处理结果",
					dataIndex : 'cas_result',
					align : 'left',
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
							return "<span style=font-size:12px;>可以制作</span>";
						case "2":
							return "<span style=font-size:12px;>需要药样</span>";
						case "3":
							return "<span style=font-size:12px;>下批制作</span>";
						case "4":
							return "<span style='color:purple;font-weight:bold;font-size:12px;'>不能制作</sapn>";
						case "5":
							return "<span style=font-size:12px;>制作完成</span>";
					}
				}
		        },{
					header : "药盒装配状态",
					dataIndex : 'ship_status',
					align : 'left',
					renderer : function(value) {
						switch (value) {
						case "0":
							return "<span style='color:red;font-weight:bold;font-size:12px;'>未装配</sapn>";
						case "1":
						    return "<span style='color:green;font-weight:bold;font-size:12px;'>已装配</sapn>";
						case "2":
							return "<span style=font-size:12px;>发货完成 </span>";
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
							return "<span style='color:blue;font-size:12px;'>蓝色药盒</sapn>";
						case "Z":
							return "<span style='color:brown;font-size:12px;'>棕色药盒</sapn>";
						}
					}
			}];
        this.callParent(arguments);
    }
});
