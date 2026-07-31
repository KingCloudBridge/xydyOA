Ext.define('XYDYOA.view.approve.GetTaskDetail', {
	extend : 'Ext.form.Panel',
	alias : 'widget.gettaskdetail',
	title : '<span class="commoncss">任务明细</span>',
	width : '40%',
	height : '50%',
	region : 'east',
	frame : true,
	reqId:'',
	taskId : '',
	submiturlk :'',
	initComponent : function() {
		this.items = [{
			xtype : 'fieldcontainer',
			name : 'eventdatafc',
			items : []
		},{
//			xtype : 'displayfield',
//			name : 'taskdetail'
//		},{
			xtype : 'hiddenfield',
			fieldLabel : 'taskid',
			name : 'id'
		},{
			xtype : 'hiddenfield',
			fieldLabel : 'form',
			name : 'form'
		}]
		this.buttons = [{
			text : '查看详情',
			action : 'showcassetteorder',
			hidden : true
		},{
			text : '批准',
			action : 'accept',
			hidden : true
		}, {
			text : '驳回',
			action : 'reject',
			hidden : true
		}];

		this.callParent(arguments);
	}
});