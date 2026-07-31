Ext.define('XYDYOA.view.medicine.DictYhPartTypeList', {
	extend: 'Ext.grid.Panel',
	alias: 'widget.dictyhparttypelist',
	region: 'east',
	columnLines: true,
	width: '70%',
	height: 380,
	frame: true,
	store: 'DictYhPartType',
	tbar: [{
		xtype: 'button',
		text: '刷新',
		action: 'refresh'
	},'-',{
		xtype: 'button',
		text: '添加零件规格',
		action: 'add'
	},'-',{
		xtype: 'button',
		text: '修改零件规格',
		action: 'update'
	},'-',{
		xtype: 'button',
		text: '删除零件规格',
		action: 'del'
	},'-',{
		xtype: 'textfield',
		fieldLabel: '零件规格代码',
		name: 'part_dm'
	},'-',{
		xtype: 'button',
		text: '查询',
		action: 'query'
	},'-',{
		xtype: 'button',
		text: '重置',
		action: 'reset'
	}],
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'DictYhPartType',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns = [{
//			header: '零件类型名称',
//			align: 'center',
//			flex: 1,
//			dataIndex: 'part_type'
//		},{
			header: '零件规格代码',
			align: 'center',
			flex: 1,
			dataIndex: 'part_subtype'
		},{
			header: '零件规格拼音代码',
			align: 'center',
			flex: 1,
			dataIndex: 'py_code'
		},{
			header: '零件规格备注',
			align: 'center',
			flex: 1,
			dataIndex: 'part_desc'
		}];
		this.callParent(arguments);
	}
})