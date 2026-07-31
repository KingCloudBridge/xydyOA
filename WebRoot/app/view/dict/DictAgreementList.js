/**
 * 代理协议字典列表视图
 * @author Pumbaa
 * 2015-5-19 9:35:38
 */
Ext.define('XYDYOA.view.dict.DictAgreementList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictagreementlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'DictAgreement',
	tbar: [{
		xtype: 'button', 
		text: '刷新页面',
		action: 'refresh'
	  },{
		xtype: 'button', 
		text: '添加协议',
		action: 'addAgreement'
	  },{
		xtype: 'button', 
		text: '修改协议',
		action: 'updateAgreement'
	  },{
		xtype: 'button', 
		text: '删除协议',
		action: 'delAgreement'
	  },{
			xtype: 'button', 
			text: '查看图片',
			action: 'showImg'
		  }],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictAgreement',
	        displayInfo: true
    }],
    initComponent: function() {
		var renderGrant = function(value) {
			switch (value) {
			case '0':
				return "区域授权";
			case '1':
				return "项目授权";
			default:
				return "异常值";
			}
		};
        this.columns = [{
			header : "协议编号",
			dataIndex : 'agree_code',
			align : 'center',
			flex : 0.5
		}, {
			header : "协议标题",
			dataIndex : 'agree_title',
			align : 'center',
			flex : 1
		}, {
			header : "协议内容",
			dataIndex : 'agree_content',
			align : 'center',
			flex : 2
		}, {
			header : "组织机构",
			dataIndex : 'agree_agency_name',
			align : 'center',
			flex : 1
		}, {
			header : "我方最终批准人",
			dataIndex : 'sign_emp_name',
			align : 'center',
			flex : 1
		}, {
			header : "最终批准日期",
			dataIndex : 'sign_date',
			align : 'center',
			flex : 1.5,
			xtype : 'datecolumn',
			format : 'Y/m/d'
		}, {
			header : "开始日期",
			dataIndex : 'begin_date',
			align : 'center',
			flex : 1.5,
			xtype : 'datecolumn',
			format : 'Y/m/d'
		}, {
			header : "截止日期",
			dataIndex : 'end_date',
			align : 'center',
			flex : 1.5,
			xtype : 'datecolumn',
			format : 'Y/m/d'
		}, {
			header : "授权方式",
			dataIndex : 'grant_type',
			align : 'center',
			flex : 1,
			renderer : renderGrant,
		}, {
			header : "项目名称",
			dataIndex : 'prj_code_name',
			align : 'center',
			flex : 1
		}, {
			header : "第一联系人",
			dataIndex : 'contact_code1_name',
			align : 'center',
			flex : 1
		}, {
			header : "第二联系人",
			dataIndex : 'contact_code2_name',
			align : 'center',
			flex : 1
		}, {
			header : "备注",
			dataIndex : 'memo',
			align : 'center',
			flex : 1.5
		}];
        this.callParent(arguments);
    }
});
