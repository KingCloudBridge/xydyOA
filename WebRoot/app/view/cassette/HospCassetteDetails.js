/**
 * 药盒订单详情
 */
Ext.define('XYDYOA.view.cassette.HospCassetteDetails' ,{
    extend: 'Ext.grid.Panel',
    title: '医院已有药盒',
    alias : 'widget.hospcassettedetails',
	region : 'center',
	height:130,
	columnLines : true,
	frame : true,
	features: [{
        ftype: 'summary'
    }],
	store : 'HospCassetteDetails',
    initComponent: function() {
        this.columns = [
		    {
				header : "药盒颜色",
				dataIndex : 'cassette_color',
				align : 'center',
				renderer : function(value) {
					switch (value) {
					case "L":
						return "蓝色药盒";
					case "Z":
						return "棕色药盒 ";
					default: 
						return "异常值";
					}
			},
			summaryType: 'count',
			 summaryRenderer: function(value, summaryData, dataIndex) {
	            return Ext.String.format('药盒汇总'); 
	        },
			flex : 1
	        },{
				header : "额定数量",
				dataIndex : 'machine_cas_qty',
				align : 'center',
				flex : 1
	        },{
				header : "已发出数量",
				dataIndex : 'send_cas_qty',
				align : 'center',
				summaryType: 'sum',
				flex : 1
	        },{
				header : "历史付费药盒总数",
				dataIndex : 'his_pay_cas_qty',
				align : 'center',
				summaryType: 'sum',
				flex : 1
	        },{
				header : "已发出付费药盒数量",
				dataIndex : 'pay_cas_qty',
				align : 'center',
				summaryType: 'sum',
				flex : 1
	        },{
				header : "返回数量",
				dataIndex : 'return_cas_qty',
				align : 'center',
				summaryType: 'sum',
				flex : 1
	        },{
				header : "历史已有药盒总数",
				dataIndex : 'his_real_cas_qty',
				align : 'center',
				summaryType: 'sum',
				flex : 1
	        },{
				header : "已有药盒总数",
				dataIndex : 'real_cas_qty',
				align : 'center',
				summaryType: 'sum',
				flex : 1
	        },{
				header : "剩余药盒数量",
				dataIndex : 'remain_cas_qty',
				align : 'center',
				flex : 1,
				renderer: function(value, metadata, record, rowIndex, colIndex, store){
					var remain_cas_qty = 0;
					remain_cas_qty = record.data.machine_cas_qty - record.data.real_cas_qty;
					  if(remain_cas_qty >= 0) {  
			                return remain_cas_qty;
			            } else {  
			                return "<span style='color:red;font-weight:bold'>"+remain_cas_qty+"</span>"; 
			            } 
	        	}
	        }
			];
        this.callParent(arguments);
    }
});
