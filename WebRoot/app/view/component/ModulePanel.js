Ext.define('XYDYOA.view.component.ModulePanel',{
	extend: 'Ext.panel.Panel',
	alias: 'widget.modulepanel',
	initComponent: function(){
		var me = this;
		me.addEvents('mouseover','click');
		me.callParent(arguments);
	},
	onRender: function(){
		var me = this;
		me.callParent(arguments);
		me.mon(me.getTargetEl(), {
            mouseover: me.onMouseOver,
            click: me.onClick,
            scope: me
        });
	},
	onMouseOver: function(e){
		var me = this;
		me.fireEvent('mouseover', me, e);
	},
	onClick: function(e){
		var me = this;
		me.fireEvent('click', me, e);
	}
});