Ext.define('XYDYOA.view.material.ShipReqFeedBack', {
	extend : 'Ext.window.Window',
	alias : 'widget.shipreqfeedback',
	title : '<span class="commoncss">物流信息反馈</span>',
	layout : 'fit',
	width : 450,
	height : 400,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side'
			},
			bodyPadding : 5,
			maxHeight : 450,
			autoScroll : true,
			frame : true,
			items : [{
						xtype : 'textarea',
						grow: true,
						anchor    : '100%',
						height : 300,
						width : 400,
						fieldLabel : '物流信息反馈',
						name : 'feed_back'
					 },{
						xtype : 'hiddenfield',
						name : 'ship_id'
					}]
		} ],
		this.buttons = [ {
			text : '保存',
			action : 'saveFeedBack'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});