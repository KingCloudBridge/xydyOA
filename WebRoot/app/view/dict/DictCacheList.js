Ext.define('XYDYOA.view.dict.DictCacheList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictcachelist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictCache',
	tbar: [{
			xtype: 'button', 
			text: '刷新',
			action: 'refresh'		//前台需要更改
		  },{
			xtype: 'button', 
			text: '同步所有字典',	
			action: 'syncall'		//前台需要更改
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictCache',
	        displayInfo: true
    }],
    initComponent: function() {
		this.columns = [{
						header : "缓存ID",
						align : 'center',
						width : 120,
						dataIndex : 'id'
					}, {
						header : "缓存描述",
						width : 140,
						align : 'center',
						dataIndex : 'desc'
					}, {
						header : "对应文件名",
						align : 'center',
						width : 200,
						dataIndex : 'fileName' 
					}, { 
							xtype: 'templatecolumn',
							id: 'operation',
							text: '操作',
							align: 'center',
							tpl: '<a style="color:blue;font-weight:bolder;cursor:pointer">同步字典</a>'}
						];
						
        this.callParent(arguments);
    }
});