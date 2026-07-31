Ext.define('XYDYOA.view.medicine.YhHospitalList', {
	extend: 'Ext.grid.Panel',
	alias: 'widget.yhhospitallist',
	region: 'west',
	columnLines: true,
	height:  380,
	width: '30%',
	frame: true,
	store: 'YhHospital',
	tbar: [{
		xtype: 'button',
		text: '刷新',
		action: 'refresh'
	},{
		xtype : 'selector',
		name : 'agency_name',
		fieldLabel : '医疗机构',
		hiddenName : 'agency_code',
		value : "",
		labelWidth : 60,
		store : Ext.create('XYDYOA.store.AgencyData')
	},{
		xtype: 'button',
		text: '查询',
		action: 'query'
	},{
		xtype: 'button',
		text: '重置',
		action: 'reset'
	}],
	selModel: { selType:'checkboxmodel' },
	bbar: [{
		xtype: 'pagingtoolbar',
		store: 'YhHospital',
		displayInfo: true
	}],
	initComponent: function() {
		this.columns =[{
			header: '医疗机构ID',
			align: 'right',
			flex: 1,
			dataIndex: 'code'
		},{
			header: '医疗机构名称',
			align: 'left',
			flex: 4,
			dataIndex: 'name'
		}];
		this.callParent(arguments);
	}
})