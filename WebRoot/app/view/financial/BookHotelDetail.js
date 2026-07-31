Ext.define('XYDYOA.view.financial.BookHotelDetail', {
	extend : 'Ext.window.Window',
	alias : 'widget.bookhoteldetail',
	title : '<span class="commoncss">酒店预定审核</span>',
	layout : 'fit',
	width : 800,
	height : 425,
	closeAction : 'hide',
	resizable : true,
	shadow : true,
	modal : true,
	border : true,
	maximizable : true,
	closable : true,
	initComponent : function() {
		this.items = [ {
			items : [ {
				xtype : 'bookhotelsubmit'
			}, {
				xtype : 'bookhotelcheck'
			} ]
		} ], this.buttons = [ {
			text : '审核',
			action : 'check'
		}, {
			text : '作废',
			action : 'cancel'
		}, {
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);

	}
})