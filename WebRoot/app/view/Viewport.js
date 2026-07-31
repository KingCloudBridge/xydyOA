Ext.define('XYDYOA.view.Viewport', {
    extend: 'Ext.container.Viewport',
    requires: [
        'XYDYOA.view.Sysheader',
        'XYDYOA.view.Systree',
        'XYDYOA.view.Sysmain'
    ],
    layout: 'border',
    items:[{
			xtype : "sysheader"
		},{
			xtype : "systree"
		},{
			xtype : "sysmain"
	}]
});
