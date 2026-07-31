Ext.define('XYDYOA.view.market.ProjectBidList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.projectbidlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'ProjectBid',
	tbar: [{
		xtype : 'button',
		text : '刷新页面',
		action : 'refresh'
	}, {
		xtype : 'button',
		text : '添加招标',
		action : 'addProjectBid'
	}, {
		xtype : 'button',
		text : '修改招标',
		action : 'updateProjectBid'
	}, {
		xtype : 'button',
		text : '删除招标',
		action : 'delProjectBid'
	}, {
		xtype : 'button',
		text : '下载附件',
		action : 'dlAttachment'
	}, {
		xtype : 'datefield',
		name : 'fromdate',
		fieldLabel : '招标时间 从',
		labelWidth: 80,
		format : 'Y-m-d',
		editable : false,
		value : ''
	}, {
		xtype : 'datefield',
		name : 'thrudate',
		fieldLabel : '到',
		labelWidth: 30,
		format : 'Y-m-d',
		editable : false,
		value : ''
	}, {
		xtype : 'button',
		text : '搜索',
		action : 'search'
	}, {
		xtype : 'button',
		text : '重置',
		action : 'reset'
	}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'ProjectBid',
	        displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
			header : "标书编码",
			dataIndex : 'serial_no',
			align : 'center',
			flex : 1
		},{
			header : "负责人",
			dataIndex : 'bid_emp_name',
			align : 'center',
			flex : 1
		}, {
			header : "招标区域",
			dataIndex : 'area',
			align : 'center',
			flex : 1
		}, {
			header : "招标链接",
			dataIndex : 'pre_link',
			align : 'center',
			flex : 1
		}, {
			header : "项目名称",
			dataIndex : 'pro_name',
			align : 'center',
			flex : 1
		}, {
			header : "最终用户",
			dataIndex : 'agecy',
			align : 'center',
			flex : 1
		}, {
			header : "招标数量",
			dataIndex : 'quantity',
			align : 'center',
			flex : 1
		}, {
			header : "预算(万元)",
			dataIndex : 'pre_amount',
			align : 'center',
			flex : 1
		}, {
			header : "购标起始",
			dataIndex : 'buy_start',
			align : 'center',
			flex : 1.5
		}, {
			header : "购标截至",
			dataIndex : 'buy_end',
			align : 'center',
			flex : 1.5
		}, {
			header : "开始日期",
			dataIndex : 'start_time',
			align : 'center',
			flex : 1.5
		}, {
			header : "参数倾向",
			dataIndex : 'param_prefer',
			align : 'center',
			flex : 1
		}, {
			header : "提交日期",
			dataIndex : 'submit_date',
			align : 'center',
			flex : 1.5
		}, {
			header : "中标链接",
			dataIndex : 'hit_link',
			align : 'center',
			flex : 1
		}, {
			header : "中标公司",
			dataIndex : 'hit_company',
			align : 'center',
			flex : 1
		}, {
			header : "中标品牌",
			dataIndex : 'brand',
			align : 'center',
			flex : 1
		}, {
			header : "中标总价",
			dataIndex : 'total_price',
			align : 'center',
			flex : 1
		}, {
			header : "中标数量",
			dataIndex : 'hit_quantity',
			align : 'center',
			flex : 1
		}, {
			header : "中标单价",
			dataIndex : 'price',
			align : 'center',
			flex : 1
		}, {
			header : "型号",
			dataIndex : 'model',
			align : 'center',
			flex : 1
		}, {
			header : "说明",
			dataIndex : 'explanation',
			align : 'center',
			flex : 1
		}, {
			header : "废标",
			dataIndex : 'discard',
			align : 'center',
			flex : 1
		}, {
			header : "完成日期",
			dataIndex : 'finish_date',
			align : 'center',
			flex : 1.5
		}];
        this.callParent(arguments);
    }
});
