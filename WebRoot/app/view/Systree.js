Ext.define('XYDYOA.view.Systree' ,{
    extend: 'Ext.panel.Panel',
    alias : 'widget.systree',
	region : 'west', // 系统导航区
	id : 'systree', // 导航树的控制点；
	single : true,
	title : '系统导航',
	iconCls:'xtdh',
	width : 160,
	collapsible:true,
	frame : true,
	collapseFirst : true,
	layout : 'accordion', // 对子面板发生作用
	bodyPadding : 1,
	split : true,
	hidden : true,
	defaults : {
		bodyStyle : 'background-color:#ffffff;padding:15px'
	},
    initComponent: function() {
    	var me = this;
        this.callParent(arguments);
    }
});
