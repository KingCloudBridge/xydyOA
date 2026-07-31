Ext.define('XYDYOA.view.medicine.YhDruginfoLogList',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhdruginfologlist',
	title: '<span class="commoncss">修改痕迹记录</span>',
	region: 'south',
	columnLines: true,
	collapsible: true,
	layout: 'border',
	split: true,
	height: 200,
	width: '100%',
	frame: true,
	store: 'YhDruginfoLog',
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhDruginfoLog',
		displayInfo: true
	}],
	initComponent : function() {
		this.columns = [ {
			header: '修改时间',
			align: 'center',
			flex: 2,
			dataIndex: 'log_time',
			renderer : function(value) {
						if (value != null){
						 return "<span style=font-size:12px;>"+Ext.Date.format(new Date(value),"Y-m-d H:i:s")+"</span>";
						} else {
							return '';
						}
					}
		},{
			header: '操作',
			align: 'center',
			flex: 1,
			dataIndex: 'update_type',
			renderer: function(value) {
				switch (value) {
					case '0': 
						return '<span style=font-size:12px;>新添加</span>';
						break;
					case '1':
						return '<span style=font-size:12px;>修改</span>';
						break;
					case '2':
						return '<span style=font-size:12px;>删除</span>';
						break;
					case '3':
						return '<span style=font-size:12px;>作废</span>';
						break;
					default :
						return '<span style=font-size:12px;>异常值</span>';
				}
			}
			
		},{
			header: '修改前药品ID',
			align: 'center',
			flex: 1,
			dataIndex: 'drug_code',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header: '修改前药品名',
			align: 'center',
			flex: 2,
			dataIndex: 'drug_name',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header: '羽根',
			align: 'center',
			flex: 1,
			dataIndex: 'vane_code',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header: '药品长度',
			align: 'center',
			flex: 1,
			dataIndex: 'drug_length',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header: '药品宽度',
			align: 'center',
			flex: 1,
			dataIndex: 'drug_width',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header: '药品厚度',
			align: 'center',
			flex: 1,
			dataIndex: 'drug_depth',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header: '修改人',
			align: 'center',
			flex: 1,
			dataIndex: 'log_emp',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}];
		
		this.callParent(arguments);
	}
})