Ext.define('XYDYOA.view.product.CPPartList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.cppartlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store: 'CPPartStore',
	tbar: [{
		xtype: 'button',
		text: '刷新',
		action: 'refresh'
	},'-',{
		xtype: 'button',
		text: '添加零件',
		action: 'add'
	},'-',{
		xtype: 'button',
		text: '修改零件',
		action: 'update'
	},'-',{
		xtype: 'button',
		text: '删除零件',
		action: 'del'
	},'-',{
		xtype: 'textfield',
		fieldLabel: '零件名称',
		LabelWidth: 60,
		name: 'part_name'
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
		store: 'CPPartStore',
		displayInfo: true
	}],
	initComponent : function() {
		this.columns = [ {
			header: '零件编码',
			align: 'right',
			width: 80,
			dataIndex: 'code'
		},{
			header: '零件名称',
			align: 'left',
			width: 500,
			dataIndex: 'name'
		},{
			header: '拼音编码',
			align: 'center',
			width: 150,
			dataIndex: 'py_code'
		}];
		this.callParent(arguments);
	}
})