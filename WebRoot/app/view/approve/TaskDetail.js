Ext.define('XYDYOA.view.approve.TaskDetail',{
	extend: 'Ext.form.Panel',
	alias: 'widget.taskdetail',
	title: '<span class="commoncss">任务明细</span>',
	region : 'east',
	saveOrUpdate:'',
	initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:80,
				msgTaret: 'side',
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items:[
			{
				xtype : 'displayfield',
				name: 'test',
				value:"你确定要生成如下月份的考勤吗？"
			},
			{
				xtype : 'datefield',
				name : 'date',
				fieldLabel : '考勤月',
				format : 'Ym',
				value: new Date(),
				maxValue: new Date(),
				labelWidth: 60,
				editable : false
			}]
		}],
		this.buttons = [
			{
                text: '批准',
                action: 'batch'
            },
            {
                text: '驳回',
                scope: this,
                handler: this.close
            }
      	];
            this.callParent(arguments);
	}
})