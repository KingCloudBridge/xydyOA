/**
 * 拒绝原因
 * @author 王云桥
 * 2015-7-28 15:02:37
 */
Ext.define('XYDYOA.view.approve.RejectReason', {
	extend : 'Ext.window.Window',
	alias : 'widget.rejectreason',
	title : '<span class="commoncss">拒绝原因</span>',
	layout : 'fit',
	width : 380,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
//	animateTarget : Ext.getBody(),取消动画效果
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype : 'textarea',
				name : 'reject_reason',
				fieldLabel : '拒绝原因',
				allowBlank : false,
				blankText : '不能为空！'
			},{
				xtype : 'hiddenfield',
				fieldLabel : 'taskid',
				name : 'id'
			}]
		} ], this.buttons = [ {
			text : '保存',
			action : 'save'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});