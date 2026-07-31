Ext.define('XYDYOA.view.sysMgr.MessageList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.messagelist',
    title:'我发送的消息',
	region: 'center',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'MessageRecord',
	tbar: [{
		xtype: 'button', 
		text: '刷新页面',
		action: 'refresh'
	},{
		xtype: 'button', 
		text: '新建消息',
		action: 'sendMessage'
	},{
		xtype: 'button', 
		text: '查看详细',
		action: 'openMessage'
	},{
		xtype: 'button', 
		text: '取消待发',
		action: 'cancelMessage'
	}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
        xtype: 'pagingtoolbar',
        store: 'MessageRecord',
        displayInfo: true
	}],
    initComponent: function() {
		this.columns = [{
        	header : "生成时间",
			dataIndex : 'occur_time',
			align : 'center',
			flex : 1.6
		}, {
			header : "发送者",
			dataIndex : 'send_emp_ref',
			align : 'center',
			flex : 0.6,
			hidden : Ext.util.Cookies.get('empSn')=='00000'?false:true
		}, {
			header : "接收者列表",
			dataIndex : 'receive_emp',
			align : 'left',
			flex : 2.3
		}, {
			header : "消息内容",
			dataIndex : 'message_content',
			align : 'left',
			flex : 6
		}, {
			header : "发送时间",
			dataIndex : 'send_time',
			align : 'center',
			flex : 1.6
		}, {
			header : "发送状态",
			dataIndex : 'status',
			align : 'center',
			flex : 0.6,
			renderer : function(value) {
				switch (value) {
				case '0':
					return "<span style='color:red;font-weight:bold;'>定时发送</span>";
				case '1':
					return "<span style='color:green;font-weight:bold;'>已发送</span>";
				case '2':
					return "<span style='color:blue;font-weight:bold;'>待发送</span>";
				case '3':
					return "<span style='color:red;font-weight:bold;'>已取消</span>";
				default:
					return "异常值";
				}
			}
		}];
        this.callParent(arguments);
    }
});
