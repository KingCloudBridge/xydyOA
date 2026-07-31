/**
 * 客户联系人列表
 * 
 */
Ext.define('XYDYOA.view.dict.DictCustomerContactsList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictcustomercontactslist',
	region : 'north',
	title : '联系人列表',
	columnLines : true,
	height : '30%',
	width:'30%',
	frame : true,
	store : 'DictContactAgency',
	tbar: [{
		xtype: 'button', 
		text: '刷新',
		action: 'refresh'
	  },'-',{
		xtype: 'button', 
		text: '添加',
		action: 'addContactDict'
	  },'-',{
		xtype: 'button', 
		text: '修改',
		action: 'update'
	  },'-',{
		xtype: 'button', 
		text: '删除',
		action: 'del'
	  }],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
			header : "姓名",
			dataIndex : 'cont_name',
			align : 'center',
			flex : 0.5
		}, {
			header : "等级",
			dataIndex : 'cont_level',
			align : 'center',
			flex : 0.5,
			renderer : function(value) {
				switch (value) {
				case '1':
					return "<span style='color:red;font-weight:bold;'>VIP</sapn>";
				case '2':
					return "<span style='color:green;font-weight:bold;'>重要</sapn>";
				case '3':
					return "<span style='color:orange;font-weight:bold;'>一般</sapn>";
				}
			}
		}, {
			header : "电话",
			dataIndex : 'cont_phone',
			align : 'center',
			flex : 1
		}, {
			header : "邮箱",
			dataIndex : 'cont_email',
			align : 'center',
			flex : 1
		}];
        this.callParent(arguments);
    }
});
