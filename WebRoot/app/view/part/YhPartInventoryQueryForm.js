Ext.define('XYDYOA.view.part.YhPartInventoryQueryForm', {
	extend: 'Ext.form.Panel',
	alias: 'widget.yhpartinventoryqueryform',
	refion: 'center',
	width: '100%',
	frame: true,
	height: 69,
	tbar: [{
		xtype: 'button',
		text: '刷新',
		action: 'refresh'
	},'-',{
		xtype: 'button',
		text: '查询库存明细',
		action: 'query'
	},'-',{
		xtype: 'button',
		text: '打印查询结果',
		action: 'print'
	},'-',{
		xtype: 'button',
		text: '导出查询结果',
		action: 'output'
	},'-',{
		xtype: 'button',
		text: '原始库存单详情',
		action: 'detail'
	}],
	initComponent: function() {
	  	this.items = [{
	  		xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
 				labelWidth: 70,
 				msgTarget: 'side',
 				margin: '2 20 2 20',
 				width: 150
			},
			bodyPadding: 5,
			frame: true,
			layout: {
		        type : 'table',
		        columns : 4
		    },
			items: [{
					xtype : 'displayfield',
					name : 'part_code',
					fieldLabel : '零件代码',
					fieldStyle : 'color:blue;font-size:11px;font-weight:bold'
				}, {
					xtype : 'displayfield',
					name : 'part_name',
					fieldLabel : '零件名称',
					fieldStyle : 'color:blue;font-size:11px;font-weight:bold'
				}, {
					xtype : 'displayfield',
					name : 'part_spec',
					fieldLabel : '零件规格',
					fieldStyle : 'color:blue;font-size:11px;font-weight:bold'
				}, {
					xtype : 'displayfield',
					name : 'part_qty',
					fieldLabel : '零件库存量',
					fieldStyle : 'color:blue;font-size:11px;font-weight:bold'
		  		}]
	  	}]
	  	this.callParent(arguments);
  	}
})