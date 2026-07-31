Ext.define('XYDYOA.view.cassette.DrugInfoList', {
    extend: 'Ext.grid.Panel',
    alias : 'widget.druginfolist',
	region : 'south',
	columnLines : true,
	height:300,
	layout : 'fit',
//	width:'100%',
	frame : true,
	store: 'DictYhDruginfo',
	layout:'fit',
	maximized : true,
	tbar: [{
		xtype: 'form',
		frame : true,
		layout: {
	        type: 'table',
	        columns: 7
		    },
	    defaults : {width : 200,labelWidth : 100,labelAlign : 'right'},
		items:[{
			xtype : 'textfield',
			name : 'drug_code_ref',
			fieldLabel : '药品名',
			hiddenName : 'drug_code',
			labelWidth : 55,
			width:250,
		},{
			xtype: 'button', 
			text: '查询',			
			action: 'searchdrug',
			width : 60
		 },{
			xtype: 'button', 
			margin:'0 5',
			text: '匹配药品',			
			action: 'query',
			width : 60
		 },{
			xtype: 'button', 
			margin:'0 5',
			text: '添加药品',			
			action: 'adddrug',
			width : 60
		 }]
		 
		
	 }],
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'DictYhDruginfo',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
					header: '药品商品名',
					align: 'left',
					flex: 1.5,
					renderer:function(value){
        			if (value != null)
        			return "<span style=font-size:12px;>" + value + "</span>";
					},
					dataIndex: 'drug_goodsname'
						
				},{
					header: '药品通用名',
					align: 'left',
					flex: 3,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'drug_name'
//				},{
//					header: '药品英文名',
//					align: 'left',
//					flex: 4,
//					dataIndex: 'drug_ename'
				},{
					header: '规格',
					align: 'center',
					flex: 2,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'drug_spec'
				},{
					header: '厂家',
					align: 'left',
					flex: 4,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'manufacture_name'
				},{
					header: '药品类型',
					align: 'center',
					flex: 1,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'drug_type'
				},{
					header: '药品形状',
					align: 'center',
					flex: 2,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'shape_pattern'
				},{
					header: '长度',
					align: 'right',
					flex: 1,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'drug_length'
				},{
					header: '厚度',
					align: 'right',
					flex: 1,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'drug_depth'
				},{
					header: '宽度',
					align: 'right',
					flex: 1,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'drug_width'		
				},{
					header: '高低杯',
					align: 'center',
					flex: 1,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'cup'	
				},{
					header: '羽根',
					align: 'center',
					flex: 2,
					renderer:function(value){
	            	if (value != null)
	                    return "<span style=font-size:12px;>" + value + "</span>";
	                	},
					dataIndex: 'vane'
				},{
					header: '杯号',
					align: 'right',
					flex: 1,
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					dataIndex: 'slidingholder'
				},{
					header: '下出口',
					align: 'right',
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					flex: 2,
					dataIndex: 'tip'
				},{
					header: '挡片',
					align: 'center',
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					flex: 1,
					dataIndex: 'partition_plate'
				},{
					header: '挡片高度',
					align: 'right',
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					flex: 2,
					dataIndex: 'ppheight'
				},{
					header: '十转电机',
					align: 'center',
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					flex: 2,
					dataIndex: 'rpm'
				},{
					header: '剪短',
					align: 'center',
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					flex: 1,
					dataIndex: 'gue_flag'
				},{
					header: '备注',
					align: 'center',
					renderer:function(value){
	            	if (value != null)
	                return "<span style=font-size:12px;>" + value + "</span>";
	            	},
					flex: 2,
					dataIndex: 'remark1'
				}];
		this.callParent(arguments);
	}
})