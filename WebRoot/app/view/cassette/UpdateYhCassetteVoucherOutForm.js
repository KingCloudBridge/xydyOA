Ext.define('XYDYOA.view.cassette.UpdateYhCassetteVoucherOutForm', {
	extend: 'Ext.form.Panel',
	alias: 'widget.updateyhcassettevoucheroutform',
	refion: 'center',
	width: '100%',
	height: 121,
	tbar: [{
		xtype: 'button',
		text: '添加药盒',
		action: 'add'
	},'-',{
		xtype: 'button',
		text: '删除药盒',
		action: 'del'
	},'-',{
		xtype: 'button',
		text: '导入药盒',
		action: 'import'
	}],
	initComponent: function() {
	  	this.items = [{
//	  		xtype: 'form',
	  		fieldDefaults: {
			labelSeparator: ':',
				lableWidth: 40,
				msgTaret: 'side',
				labelAlign : 'left',
				margin: '2 15 2 15',
				width: 300
		},
		bodyPadding: 5,
		frame: true,
		layout: {
	        type : 'table',
	        columns : 2
	    },
			items: [{
					xtype : 'textfield',
					name : 'voucher_id',
					labelStyle: 'color:blue;font-weight:bold;',
					fieldStyle: 'color:black;background:gray;',
					readOnly: true,
					fieldLabel : '编号(*)'
				}, {
					xtype : 'combo',
					fieldLabel : '订单编号',
					name : 'order_no',
					readOnly: true,
					store: Ext.create('XYDYOA.store.YhCasOrderInfoData'),
					displayField : 'name',
					valueField : 'code',
					queryMode : 'local',
					allowBlank : true
				},{
					xtype : 'datetimefield',
					name : 'voucher_date',
					fieldLabel : '出库日期',
					format : 'Y-m-d H:i:s'
				},{
					xtype: 'textfield',
					name: 'voucher_desc',
					maxLength: 70,
					maxLengthText: '机器备注长度不能超过70位',
					fieldLabel: '备注'
				},{
					xtype : 'combo',
					fieldLabel : '医院',
					name : 'hosp_code',
					readOnly: true,
					store : Ext.create('XYDYOA.store.AgencyAllData'),
					displayField : 'name',
					valueField : 'code',
					queryMode : 'local',
					allowBlank : true
				},{
					xtype: 'hidden',
					name: 'voucher_no'
				},{
					xtype: 'hidden',
					name: 'cas_code'
				},{
					xtype: 'hidden',
					name: 'acct_type'
				},{
					xtype: 'hidden',
					name: 'store_type'
				},{
					xtype: 'hidden',
					name: 'confirm_flag'
				}]
	  	}]
	  	this.callParent(arguments);
  	}
})