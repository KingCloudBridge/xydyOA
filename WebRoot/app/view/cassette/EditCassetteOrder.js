Ext.define('XYDYOA.view.cassette.EditCassetteOrder',{
	extend: 'Ext.window.Window',
	alias: 'widget.editcassetteorder',
	title : '<span class="commoncss">修改药盒订单</span>',
	layout : 'fit',
	width : 1350,
	height : 433,
	closeAction : 'hide',
	maximized : true,
	resizable : true,
	shadow : true,
	modal : true,
//	maximizable : true,
	closable : true,
	reqId : '',
	tbar: [{
		xtype: 'button',
		text: '保存',
		action: 'save'
	},'-',{
		xtype: 'button',
		text: '导入订单',
		action: 'import'
	},'-',{
		xtype: 'button',
		text: '修改药盒',
		action: 'editcas'
	},'-',{
		xtype: 'button',
		text: '删除药盒',
		action: 'del'
	},'-',{
		xtype : 'button',
		text : '添加药品',
		action:'adddrugs'
	},'-',{
		xtype : 'button',
		text : '检查成品',
		action : 'checked'
	},'-',{
		xtype : 'button',
		text : '检查二次库',
		action : 'checkReturnStore'
	},'-',{
		xtype : 'button',
		text : '取消检查成品',
		action : 'cancelchecked'
	},'-',{
		xtype : 'button',
		text : '取消匹配',
		action : 'canceldetail'
	},'-',{
		xtype: 'button',
		text: '导出excel',
		action: 'exportexcel'
	},'-',{
		xtype: 'button',
		text: '成品标签导出',
		action: 'exportcasexcel'
	},'-',{
		xtype: 'button',
		text: '复制订单',
		action: 'copy'
	},'-',{
//		xtype: 'button',
//		text: '生成销售订单',
//		action: 'sailorder'
//	},'-',{
//		xtype: 'button',
//		text: '开票管理',
//		action: 'kaipiao'
//	},{
		xtype: 'button',
		text: '关闭',
		action:'colose'
	}],
	initComponent : function(){
		this.items = [{
			items : [{
				xtype : 'editorderinfo',
				width: '100%'
			},{
				xtype : 'cassetteorderdetail',
				width: '100%'
			},{
				xtype : 'druginfolist',
				width: '100%'
			}]
		}];
		this.callParent(arguments);
	
	}
})