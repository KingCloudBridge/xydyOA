Ext.define('XYDYOA.view.medicine.DictCassetteCode', {
	extend : 'Ext.panel.Panel',
	alias : 'widget.dictcassettecode',
	region : 'center',
	layout : 'border',
	frame : true,
	tbar: [{
		xtype: 'button', 
		text: '新建字典',
		action: 'add'
	  },{
		xtype: 'button', 
		text: '停用字典',
		action: 'del'
	  }],
	items : [ {
		xtype : 'dictcascataloglist'
	}, 
	{
		xtype : 'dictcascodelist'
	} ],
	initComponent : function() {
		this.callParent(arguments);
	}
});
