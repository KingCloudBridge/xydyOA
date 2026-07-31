Ext.define('XYDYOA.view.medicine.YhDruginfoList', {
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhdruginfolist',
	region: 'center',
	layout: 'border',
	split: true,
	columnLines: true,
	height: 380,
	frame: true,
	store: 'DictYhDruginfoAll',
	tbar: [{
		xtype : 'buttongroup',
				columns : 10,
				floatable : true,
				defaults : {
					scale : 'small',
					labelAlign : 'right',
					width : 80
				},
		items: [{
			xtype: 'button',
			text: '刷新',
			iconCls: 'refresh',
			action: 'refresh'
		},
		{
			xtype: 'button',
			text: '添加药品',
			iconCls: 'add',
			action: 'add'
		},
		{
			xtype: 'button',
			text: '修改药品',
			iconCls: 'edit',
			action: 'update'
		},
		{
			xtype: 'button',
			text: '作废药品',
			action: 'cancel'
		},
		{
			xtype: 'button',
			text: '删除药品',
			iconCls: 'delete1',
			action: 'del'
		},
		{
			xtype : 'splitbutton',
				text : '更多功能',
				iconCls : 'rainbow',
				arrowAlign : 'bottom',
				colspan : 6,
				menu : {
					items : [{
								text : '导入EXCEL',
								action : 'excelin',
								iconCls : 'basket_put'
							}, {
								text : '导出EXCEL',
								action : 'excel',
								iconCls : 'basket_remove'
							}, {
								text : '详细信息',
								action : 'xiangxi',
								iconCls : 'attach'
							}, {
								text : '打印',
								action : 'print',
								iconCls : 'preb_print1'
							}]
				}
			},
			{
				xtype: 'textfield',
				name: 'drug_code',
				fieldLabel: '药品编号',
				labelWidth : 65,
				emptyText: '请输入...',
				width : 200
			},
			{
				xtype: 'textfield',
				name: 'drug_goodsname',
				fieldLabel: '药品商用名',
				labelWidth : 65,
				emptyText: '请输入...',
				width : 200
			},
			{
				xtype: 'textfield',
				name: 'yp_name',
				fieldLabel: '药品通用名',
				colspan : 2,
				labelWidth : 65,
				emptyText: '请输入...',
				width : 200
			},
			{
				xtype: 'textfield',
				name: 'yp_manufacture',
				fieldLabel: '厂家',
				colspan : 2,
				labelWidth : 50,
				emptyText: '请输入...',
				width : 200
			},{
				xtype: 'textfield',
				name: 'vane',
				fieldLabel: '羽根',
				colspan : 2,
				labelWidth : 65,
				emptyText: '请输入...',
				width : 200
			},{
				xtype : 'button',
				text : '查          询',
				iconCls : 'query',
				action : 'query'
			},{
				xtype : 'button',
				text : '重          置',
				iconCls : 'reset',
				action : 'reset'
			}]
	}],
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'DictYhDruginfoAll',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
					header: '更新日期',
					align: 'center',
					flex: 2,
					dataIndex: 'reg_date',
					renderer : function(value) {
						if (value != null){
						 return "<span style=font-size:12px;>"+Ext.Date.format(new Date(value),"Y-m-d")+"</span>";
						} else {
							return '';
						}
					}
				},{
					header: '医院名称',
					align: 'left',
					flex: 4,
					dataIndex: 'source_hosp',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '药品编号',
					align: 'right',
					flex: 3,
					dataIndex: 'drug_code',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '药品商品名',
					align: 'left',
					flex: 2,
					dataIndex: 'drug_goodsname',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '药品通用名',
					align: 'left',
					flex: 4,
					dataIndex: 'drug_name',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '规格',
					align: 'center',
					flex: 2,
					dataIndex: 'drug_spec',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '厂家',
					align: 'left',
					flex: 4,
					dataIndex: 'manufacture_name',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '高低杯',
					align: 'center',
					flex: 1,
					dataIndex: 'cup',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}		
				},{
					header: '羽根',
					align: 'center',
					flex: 2,
					dataIndex: 'vane',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '杯号',
					align: 'right',
					flex: 1,
					dataIndex: 'slidingholder',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '下出口',
					align: 'right',
					flex: 1,
					dataIndex: 'tip',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '挡片',
					align: 'center',
					flex: 1,
					dataIndex: 'partition_plate',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '挡片高度',
					align: 'right',
					flex: 2,
					dataIndex: 'ppheight',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
				},{
					header: '十转电机',
					align: 'center',
					flex: 2,
					dataIndex: 'rpm',
					renderer:function(value){
		        	if (value != null)
		        		return "<span style=font-size:12px;>" + value + "</span>";
		        	}	
		},{
			header: '剪短',
			align: 'center',
			flex: 2,
			dataIndex: 'gue_flag',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}	
		},{
			header: '状态',
			align: 'center',
			flex: 2,
			dataIndex: 'open_flag',
			renderer:function(value){
			switch (value) {
			case '0':
				return "<span style=font-size:12px;>未开放</span>";
			case '1':
				return "<span style=font-size:12px;>已开放</span>";
			case '2':
				return "<span style=font-size:12px;color:red;font-weight:bold;>已作废</span>";
			default:
				return "<span style=font-size:12px;color:red;font-weight:bold;>异常值</span>";	
			}}
		},{
			header: '备注',
			align: 'center',
			flex: 4,
			dataIndex: 'remark1',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}		
}];
		this.callParent(arguments);
	}
})