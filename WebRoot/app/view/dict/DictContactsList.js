/**
 * 联系人字典列表视图
 * @author Pumbaa
 * 2015-5-19 9:36:22
 */
Ext.define('XYDYOA.view.dict.DictContactsList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictcontactslist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictContacts',
	tbar: [{
		xtype: 'button', 
		text: '刷新页面',
		action: 'refresh'
	  },{
		xtype: 'button', 
		text: '添加联系人',
		action: 'addContacts'
	  },{
		xtype: 'button', 
		text: '修改联系人',
		action: 'updateContacts'
	  },{
		xtype: 'button', 
		text: '删除联系人',
		action: 'delContacts'
	  }],
	features:[{
		ftype : 'grouping',
		showSummaryRow : true
	}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	    xtype: 'pagingtoolbar',
	    store: 'DictContacts',
	    displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
	    	header : "联系人编号",
			dataIndex : 'cont_code',
			align : 'center',
			flex : 0.5
		}, {
			header : "姓名",
			dataIndex : 'cont_name',
			align : 'center',
			flex : 1
		}, {
			header : "性别",
			dataIndex : 'cont_gender',
			align : 'center',
			flex : 0.5,
			renderer : function(value) {
				switch (value) {
				case '0':
					return "女";
				case '1':
					return "男";
				default:
					return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
				}
			}
		}, {
			header : "工作单位",
			dataIndex : 'cont_company',
			align : 'center',
			flex : 1
		}, {
			header : "职务",
			dataIndex : 'cont_postion',
			align : 'center',
			flex : 1
		}, {
			header : "电话列表",
			dataIndex : 'cont_phone',
			align : 'center',
			flex : 1
		}, {
			header : "邮箱列表",
			dataIndex : 'cont_email',
			align : 'center',
			flex : 1
		}, {
			header : "地址",
			dataIndex : 'cont_address',
			align : 'center',
			flex : 1.5
		}, {
			header : "其它联络方式",
			dataIndex : 'cont_others',
			align : 'center',
			flex : 1
		}, {
			header : "所属医院",
			dataIndex : 'agencyref',
			align : 'center',
			flex : 2
//		}, {
//			header : "状态",
//			dataIndex : 'status',
//			align : 'center',
//			flex : 1,
//			renderer : function(value) {
//				switch (value) {
//				case '0':
//					return "弃用";
//				case '1':
//					return "正常";
//				default:
//					return "异常值";
//				}
//			}
		}];
        this.callParent(arguments);
    }
});
