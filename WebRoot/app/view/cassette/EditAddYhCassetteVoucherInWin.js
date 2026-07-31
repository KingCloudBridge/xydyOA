Ext.define('XYDYOA.view.cassette.EditAddYhCassetteVoucherInWin',{
	extend: 'Ext.window.Window',
	alias: 'widget.editaddyhcassettevoucherinwin',
	title : '<span class="commoncss">添加药盒入库单</span>',
    layout: 'border',
	width : 1000,
	height : 362,
	closeAction : 'hide',
	resizable : true,
	shadow : true,
	modal : true,
	maximizable : true,
	closable : true,
	saveOrUpdate : '',
	initComponent : function(){
		this.items = [{
			xtype : 'editaddyhcassettevoucherin'
		},{
			xtype : 'yhcassettepurchaseinfoapprovedlist'
		}],
		this.callParent(arguments);
	
	}
})