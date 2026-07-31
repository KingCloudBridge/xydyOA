Ext.define('XYDYOA.view.cassette.EditUpdateYhCassetteVoucherIn',{
	extend: 'Ext.window.Window',
	alias: 'widget.editupdateyhcassettevoucherin',
	title : '<span class="commoncss">修改药盒入库单</span>',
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
	saveOrUpdate : '1',
	initComponent : function(){
		this.items = [{
			items : [{
				xtype : 'updateyhcassettevoucherinform'
			},{
				xtype : 'yhcassettevoucherdetailin'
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