/**
 * 通用图片显示窗口
 * @author Bridge
 * 2015-6-12 20:14:49
 */
Ext.define('XYDYOA.view.approve.ApproveImageWindow', {
	extend : 'Ext.window.Window',
	alias : 'widget.approveimagewindow',
	title : '<span class="commoncss">图片查看</span>',
	layout : 'fit',
	closeAction : 'hide',
	shadow : true,
	modal : true,
	border : true,
	maximizable : true,
	resizable : true,
	closable : true,
	autoScroll : true,
	maximized : false,
	height : 400,
	width : 500,
//	minHeight : 300,
//	minWidth : 300,
//	animateTarget : Ext.getBody(),
	initComponent : function() {
	this.items= [{
		xtype: 'image',
		src: ''
	} ];

	this.callParent(arguments);
	}
});