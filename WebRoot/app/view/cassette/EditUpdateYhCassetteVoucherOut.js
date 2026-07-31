Ext.define('XYDYOA.view.cassette.EditUpdateYhCassetteVoucherOut',{
	extend: 'Ext.window.Window',
	alias: 'widget.editupdateyhcassettevoucherout',
	title : '<span class="commoncss">修改药盒出库单(返回品暂不支持)</span>',
	layout : 'fit',
	width : 800,
	height : 425,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	saveOrUpdate : '1',
	initComponent : function(){
		this.items = [{
			items : [{
				xtype : 'updateyhcassettevoucheroutform'
			},{
				xtype : 'yhcassettevoucherdetailout'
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