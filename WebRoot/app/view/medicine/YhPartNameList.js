Ext.define('XYDYOA.view.medicine.YhPartNameList', {
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhpartnamelist',
	region: 'center',
	columnLines: true,
	width: '30%',
	height: 380,
	frame: true,
	store: 'DictYhPartinfo',
	tbar: [{
		xtype: 'button',
		text: '刷新',
		action: 'refresh'
//	},'-',{
//		xtype: 'button',
//		text: '添加零件',
//		action: 'add'
//	},'-',{
//		xtype: 'button',
//		text: '修改零件',
//		action: 'update'
//	},'-',{
//		xtype: 'button',
//		text: '删除零件',
//		action: 'delete'
	}],
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'DictYhPartinfo',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
					header: '零件编号',
					align: 'right',
					flex: 1,
					dataIndex: 'part_code'
				},{
					header: '零件名称',
					align: 'left',
					flex: 2,
					dataIndex: 'part_name'
		}];
		this.callParent(arguments);
	}
})