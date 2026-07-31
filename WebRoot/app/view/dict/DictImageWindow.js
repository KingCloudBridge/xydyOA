/**
 * 通用图片显示窗口
 * @author Pumbaa
 * 2015-5-26 20:14:49
 */
Ext.define('XYDYOA.view.dict.DictImageWindow', {
	extend : 'Ext.window.Window',
	alias : 'widget.dictimagewindow',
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
	initComponent : function() {
	this.items= [{
		xtype: 'image',
		src: ''
	} ];

	this.callParent(arguments);
	}
});