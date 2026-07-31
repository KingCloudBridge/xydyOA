/**
 * 药盒发货单明细视图
 * @author Pumbaa
 * @2015年12月23日13:49:00
 */
Ext.define('XYDYOA.view.cassette.YhCassetteShipDetailList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.yhcassetteshipdetaillist',
    region : 'center',
	title : '药盒发货详情',
	columnLines : true,
	frame : true,
	store : 'YhCassetteShipDetail',
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	    xtype: 'pagingtoolbar',
	    store: 'YhCassetteShipDetail',
	    displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
        	header : "药盒ID",
			dataIndex : 'cas_id',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "药盒颜色",
			dataIndex : 'cas_code_ref',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case '蓝色':
					return '<span style = "color : #0000C0; font-weight : bold;font-size:12px;">' + value + '</sapn>';
				default:
					return value;
				}
			}
		}, {
			header : "数量",
			dataIndex : 'cas_qty',
			align : 'center',
			flex : 0.5,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "发货状态",
			dataIndex : 'ship_status',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case '1':
					return '<span style = "color : #00C000; font-weight : bold;font-size:12px;">本次发货</sapn>';
				case '2':
					return '<span style = "color : #0000C0; font-weight : bold;font-size:12px;">下次发货</sapn>';
				case '3':
					return '<span style = "color : #C00000; font-weight : bold;font-size:12px;">不能制作</sapn>';
				default:
					return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
					}
				}
		}, {
			header : "对应订单编号",
			dataIndex : 'order_item_id',
			align : 'center',
			flex : 0.5,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "商用名",
			dataIndex : 'drug_goodsname',
			align : 'left',
			flex : 2,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "通用名",
			dataIndex : 'drug_name',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "规格",
			dataIndex : 'drug_spec',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "厂家",
			dataIndex : 'manufacture',
			align : 'left',
			flex : 2,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "高低杯",
			dataIndex : 'cup',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "羽根",
			dataIndex : 'vane',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "杯号",
			dataIndex : 'slidingholder',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "下出口",
			dataIndex : 'tip',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "挡片",
			dataIndex : 'partition_plate',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "十转电机",
			dataIndex : 'rpm',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "剪短",
			dataIndex : 'gue_flag',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
        	header : "备注",
			dataIndex : 'cas_remark',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}];
        this.callParent(arguments);
    }
});
