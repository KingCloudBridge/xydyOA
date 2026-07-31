/**
 * 项目进度明细附件和费用记录视图父panel
 * @author Pumbaa
 * @2015-6-30 10:22:27
 */
Ext.define('XYDYOA.view.market.ProjectRecordACList', {
	extend : 'Ext.panel.Panel',
	alias : 'widget.projectrecordaclist',
	region : 'east',
	layout : 'border',
	width : '30%',
	frame : true,
	items : [ {
		xtype : 'projectrecordattachmentlist'
	}, {
		xtype : 'projectrecordchargelist'
	} ],
	initComponent : function() {
		this.callParent(arguments);
	}
});
