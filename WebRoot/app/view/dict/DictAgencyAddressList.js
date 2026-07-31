Ext.define('XYDYOA.view.dict.DictAgencyAddressList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.dictagencyaddresslist',
    region : 'center',
    width : '30%',
	title : '资质地址列表',
	columnLines : true,
	frame : true,
	store : 'DictAgencyAddress',
	tbar: [{
			xtype: 'button',
			text: '添加',
			action: 'addAddress'
		  }],
	selModel: { selType:'checkboxmodel' },
	initComponent: function() {
		this.columns = [{
						header : '医院名称',
						align: 'center',
						dataIndex: 'hosp_name',
						width:180
					},{
						header : '地址',
						align: 'center',
						dataIndex: 'address',
						width:300
					},{
						header : '联系人',
						align: 'center',
						dataIndex: 'relationship',
						width:60
					},{
						header : '电话',
						align: 'center',
						dataIndex: 'tel',
						width:80
					},{
						header : '备注',
						align: 'center',
						dataIndex: 'memo',
						width:100
					},{
						xtype: 'templatecolumn',
						id: 'operation46',
						text: '删除',
						width:60,
						align: 'center',
						tpl: '<a style="color:blue;font-weight:bolder;cursor:pointer">删除</a>'
					}];
		this.callParent(arguments);
	}
})