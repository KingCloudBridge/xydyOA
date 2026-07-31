Ext.define('XYDYOA.view.dict.DictAgencyQulificationList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.dictagencyqulificationlist',
    region : 'south',
    width : '30%',
	title : '资质信息列表',
	height:'30%',
	columnLines : true,
	frame : true,
	store : 'DictAgencyQulification',
	tbar: [{
//			xtype: 'button',
//			text: '刷新资质',
//			action: 'refresh'
//		},{
			xtype: 'button',
			text: '添加资质',
			action: 'addQulification'
//		},{
//			xtype: 'button',
//			text: '删除资质',
//			action: 'delQulification'
		}],
	selModel: { selType:'checkboxmodel' },
	initComponent: function() {
		this.columns = [{
		/*{
			header: '资历编号',
			dataIndex: 'qulification_id',
			align: 'center'
		},{*/
			header : '资质名称',
			align: 'center',
			dataIndex: 'qulification_title',
			flex : 1.5
		},{
			header: '资质证件',
			align: 'center',
			width:65,
			id: 'agencyimg',
			dataIndex: 'qulification_img',
			renderer : function(value) {
				return '<span style="color:green;">图像</span>';
			},
			flex : 1.5
		},{
			header: '创建时间',
			align: 'center',
			width: 150,
			dataIndex: 'create_time',
			xtype : 'datecolumn',
			format : 'Y/m/d H:i:s',
			flex : 1.5
		},
			/*{
			xtype: 'templatecolumn',
			id: 'operation44',
			text: '添加',
			align: 'center',
			tpl: '<a style="color:blue;font-weight:bolder;cursor:pointer">添加资质</a>'
		},*/
		{
			xtype: 'templatecolumn',
			id: 'operation45',
			text: '删除资质',
			width:65,
			align: 'center',
			tpl: '<a style="color:blue;font-weight:bolder;cursor:pointer">删除</a>',
			flex : 1.5
		}];
		this.callParent(arguments);
	}
})