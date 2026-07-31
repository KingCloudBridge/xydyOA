Ext.define('XYDYOA.view.cassette.EditAddYhCassetteVoucherOutWin',{
	extend: 'Ext.window.Window',
	alias: 'widget.editaddyhcassettevoucheroutwin',
	title : '<span class="commoncss">添加药盒出库单</span>',
    layout: 'border',
	width : 900,
	height : 362,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	maximizable : false,
	closable : true,
	saveOrUpdate : '',
	initComponent : function(){
		this.items = [{
			xtype : 'editaddyhcassettevoucherout'
		},{
			xtype : 'yhcassetteshiporderlist'
		}],
		this.callParent(arguments);
	
	}
})