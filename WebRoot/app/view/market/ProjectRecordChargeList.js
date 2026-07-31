/**
 * 项目进度明细费用视图
 * @author Pumbaa
 * @2015-6-17 14:36:35
 */
Ext.define('XYDYOA.view.market.ProjectRecordChargeList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.projectrecordchargelist',
	region : 'south',
	title : '项目进度明细费用列表',
	height : '50%',
	columnLines : true,
	frame : true,
	store : 'ProjectRecordCharge',
	tbar: [{
		xtype: 'button', 
		text: '刷新列表',
		action: 'refreshProjectRecordCharge'
	  },{
		xtype: 'button', 
		text: '添加费用记录',
		action: 'addProjectRecordCharge'
	  },{
		xtype: 'button', 
		text: '删除费用记录',
		action: 'delProjectRecordCharge'
		  }],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
			header : "编号",
			dataIndex : 'charge_id',
			align : 'center',
			flex : 0.5
        }, {
			header : "类别",
			dataIndex : 'amount_type',
			align : 'center',
			flex : 1
		}, {
			header : "金额",
			dataIndex : 'amount',
			align : 'center',
			flex : 1.5,
			xtype : 'numbercolumn',
			format : '0,000.00'
		}, {
			header : "摘要",
			dataIndex : 'amount_desc',
			align : 'center',
			flex : 1.5
		}, {
			header : "创建时间",
			dataIndex : 'create_time',
			align : 'center',
			flex : 2,
			xtype : 'datecolumn',
			format : 'Y/m/d H:i:s'
		}];
        this.callParent(arguments);
	}
});
