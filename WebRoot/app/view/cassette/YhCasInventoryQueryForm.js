Ext.define('XYDYOA.view.cassette.YhCasInventoryQueryForm', {
	extend: 'Ext.form.Panel',
	alias: 'widget.yhcasinventoryqueryform',
	refion: 'center',
	width: '100%',
	frame: true,
//	height: 69,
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
		action: 'printDetail'
	},'-',{
		xtype: 'button',
		text: '导出查询结果',
		action: 'outPutToExcel'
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
// 				margin: '2 20 2 20',
 				width: 180
			},
			bodyPadding: 5,
			frame: true,
			layout: {
		        type : 'table',
		        columns : 5
		    },
			items: [{
					xtype : 'displayfield',
					name : 'cas_id',
					fieldLabel : '药盒代码',
					fieldStyle : 'color:blue;font-size:11px;'
				}, {
					xtype : 'displayfield',
					name : 'cassette_name',
					fieldLabel : '药盒颜色',
					fieldStyle : 'color:blue;font-size:11px;',
//					renderer : function(value) {
//						switch (value) {
//							case 'L':
//								return "蓝色药盒";
//							case 'Z':
//								return "棕色药盒";
//							default:
//								return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
//						}
//					}
				}, {
					xtype : 'displayfield',
					name : 'vane',
					fieldLabel : '羽根',
					fieldStyle : 'color:blue;font-size:11px;'
				}, {
					xtype : 'displayfield',
					name : 'cup',
					fieldLabel : '高低杯',
					fieldStyle : 'color:blue;font-size:11px;'
				}, {
					xtype : 'displayfield',
					name : 'agency_name',
					fieldLabel : '医院名称',
					fieldStyle : 'color:blue;font-size:11px;',
					width : 200
				}, {
					xtype : 'displayfield',
					name : 'slidingholder',
					fieldLabel : '杯号',
					fieldStyle : 'color:blue;font-size:11px;'
				}, {
					xtype : 'displayfield',
					name : 'tip',
					fieldLabel : '下出口',
					fieldStyle : 'color:blue;font-size:11px;'
				}, {
					xtype : 'displayfield',
					name : 'partition_plate',
					fieldLabel : '挡片',
					fieldStyle : 'color:blue;font-size:11px;'
				}, {
					xtype : 'displayfield',
					name : 'acct_qty',
					fieldLabel : '库存量',
					fieldStyle : 'color:blue;font-size:11px;'
		  		}]
	  	}]
	  	this.callParent(arguments);
  	}
})