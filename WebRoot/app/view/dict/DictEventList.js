Ext.define('XYDYOA.view.dict.DictEventList',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.dicteventlist',
	region: 'center',
	columnLines: true,
	height: 380,
	frame: true,
	store: 'DictEvent',
	tbar: [{
			xtype: 'button',
			text: '刷新页面',
			action: 'refresh'
		},'-',{
			xtype: 'button',
			text: '添加事件',
			action: 'addEvent'
		},'-',{
			xtype: 'button',
			text: '修改事件',
			action: 'updateEvent'
		},'-',{
			xtype: 'button',
			text: '删除事件',
			action: 'delEvent'
		}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictEvent',
	        displayInfo: true
    }],
	initComponent: function() {
		this.columns = [{
						header: "ID",
						align: 'center',
						flex: 1,
						dataIndex : 'code'
					},{
						header: "事件类型名称",
						align: 'center',
						flex: 5,
						dataIndex: 'name'
					},{
						header: "事件类型描述",
						align: 'center',
						flex: 10,
						dataIndex: 'prj_desc'
					}];
		this.callParent(arguments);
	}
});