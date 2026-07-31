Ext.define('XYDYOA.view.cassette.EditUpdateYhCassetteVoucher',{
	extend: 'Ext.window.Window',
	alias: 'widget.editupdateyhcassettevoucher',
	title : '<span class="commoncss">添加药盒</span>',
	layout : 'fit',
	width : 572,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	saveOrUpdate : '1',
	voucherId : '',
	initComponent : function(){
		this.items = [{
			items : [{
				xtype : 'updateyhcassettevoucherform'
			},{
				xtype : 'yhcassettevoucherdetailall'
			}]
		}], this.buttons = [{
			text : '保存',
			action : 'save'
		},{
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	
	}
})