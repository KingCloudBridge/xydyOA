Ext.define('XYDYOA.view.material.InStockWin',{
	extend: 'Ext.window.Window',
	alias: 'widget.instockwin',
	title : '<span class="commoncss">入库临时单据</span>',
	layout : 'vbox',
	width : 800,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	initComponent : function(){
		this.items = [{
						xtype : 'instocklist'
			        },{
						xtype : 'instockdetailtemplist'
			        }],
	   this.buttons = [{
						text : '确定',
						action: 'save'
					},{
						text : '取消',
						scope : this,
						handler : this.close
					}];
	this.callParent(arguments);
	}
})