Ext.define('XYDYOA.view.cassette.UpdateYhCassetteVoucherForm', {
	extend: 'Ext.form.Panel',
	alias: 'widget.updateyhcassettevoucherform',
	refion: 'center',
	width: '100%',
	initComponent: function() {
	  	this.items = [{
	  	xtype: 'form',
		bodyPadding: 5,
		frame: true,
		layout: {
	        type : 'table',
	        columns : 5
	    },
	    defaults: {
	    	left:'5px',
	    	width : 150,
			labelWidth : 55,
			bodyStyle: 'padding:20px'
	    },
			items: [{
				xtype: 'textfield',
				name: 'vane',
				fieldLabel: '羽根'
			},{
				xtype: 'textfield',
				name: 'drug_name',
				fieldLabel: '药品名'
			},{
				xtype: 'textfield',
				name: 'drug_code',
				fieldLabel: '药品编号'
			},{
				xtype: 'button',
				text: '查询',
				action: 'query',
				width : 50
			},{
				xtype: 'button',
				text: '重置',
				action: 'reset',
				width : 50
			}]
	  	}]
	  	this.callParent(arguments);
  	}
})