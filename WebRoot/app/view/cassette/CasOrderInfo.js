Ext.define('XYDYOA.view.cassette.CasOrderInfo', {
	extend: 'Ext.form.Panel',
	alias: 'widget.casorderinfo',
	region: 'north',
//	width: '100%',
	height: 65,
	maximized : true,
	initComponent: function() {
	  	this.items = [{
	  		xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
 				lableWidth: 40,
 				msgTaret: 'side',
 				labelAlign : 'center',
 				margin: '2 10 2 10',
 				width: 230
			},
			bodyPadding: 5,
			frame: true,
			layout: {
		        type : 'table',
		        columns : 5
		    },
			items: [{
					xtype : 'displayfield',
					name : 'req_id',
					fieldLabel : '订单序列号'
				}, {
					xtype : 'displayfield',
					name : 'order_no',
					fieldLabel : '订单编号'
				},{
					xtype : 'displayfield',
					fieldLabel : '项目名称',
					name:'prj_name',
				}, {
					xtype : 'displayfield',
					name : 'hosp_name',
					fieldLabel : '医院',
				}, {
					xtype : 'displayfield',
					fieldLabel : '备注',
					name : 'remark'
				}, {
					xtype : 'displayfield',
					name : 'from_name',
					fieldLabel : '制单人',
				}, {
					xtype : 'displayfield',
					fieldLabel : '机器数量',
					name : 'machine_qty'
				} , {
				    xtype: "displayfield",
				    name: "order_type",
				    fieldLabel: "订单类型",
				}, {
					fieldLabel : '机器类型',
					xtype : 'displayfield',
					name : 'machine_type',
				}]
	  	}]
	  	this.callParent(arguments);
  	}
})