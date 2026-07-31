/**
 * 合同字典列表视图
 * @author Pumbaa
 * 2015-5-19 9:36:45
 */
Ext.define('XYDYOA.view.dict.DictContractList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictcontractlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictContract',
	tbar: [{
		xtype: 'button', 
		text: '刷新页面',
		action: 'refresh'
	  },{
		xtype: 'button', 
		text: '添加合同',
		action: 'addContract'
	  },{
		xtype: 'button', 
		text: '修改合同',
		action: 'updateContract'
	  },{
		xtype: 'button', 
		text: '删除合同',
		action: 'delContract'
	  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictContract',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
        	header : "合同编码",
			dataIndex : 'contract_code',
			align : 'center',
			flex : 1
		}, {
			header : "类型",//
			dataIndex : 'contract_type',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
					case '0':
						return "<span style='color:red;font-weight:bold;'>普通合同</sapn>";
					case '1':
						return "<span style='color:green;font-weight:bold;'>维保合同</sapn>";
					default:
						return "异常值";
				}
			}
		}, {
			header : "内容",
			dataIndex : 'contract_content',
			align : 'center',
			flex : 2
		}, {
			header : "签订人",//
			dataIndex : 'sign_emp_name',
			align : 'center',
			flex : 1
		}, {
			header : "签订日期",//
			dataIndex : 'sign_date',
			align : 'center',
			flex : 1.5,
//			xtype : 'datecolumn',
		}, {
			header : "最终客户",//
			dataIndex : 'contract_custom_name',
			align : 'center',
			flex : 1
		}, {
			header : "甲方",
			dataIndex : 'contract_pay_name',
			align : 'center',
			flex : 1
		}, {
			header : "价格",//
			dataIndex : 'contract_amt',
			align : 'center',
			flex : 1.5,
			xtype : 'numbercolumn',
			format : '0,000.00'
//		}, {
//			header : "第一联系人",//
//			dataIndex : 'contact_name1',
//			align : 'center',
//			flex : 1
//		}, {
//			header : "第二联系人",//
//			dataIndex : 'contact_name2',
//			align : 'center',
//			flex : 1
//		}, {
//			header : "备注",//
//			dataIndex : 'memo',
//			align : 'center',
//			flex : 1.5
		}];
        this.callParent(arguments);
    }
});
