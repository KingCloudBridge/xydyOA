Ext.define('XYDYOA.view.part.UpdateYhPartVoucherInForm', {
	extend: 'Ext.form.Panel',
	alias: 'widget.updateyhpartvoucherinform',
	refion: 'center',
	width: '100%',
	height: 101,
	tbar: [{
		xtype: 'button',
		text: '添加零件',
		action: 'add'
	},'-',{
		xtype: 'button',
		text: '删除零件',
		action: 'del'
	},'-',{
		xtype: 'button',
		text: '导入数据',
		action: 'input'
	}],
	initComponent: function() {
	  	this.items = [{
	  		xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
 				labelWidth: 70,
 				msgTarget: 'side',
 				margin: '2 20 2 20',
 				width: 220
			},
			bodyPadding: 5,
			frame: true,
			layout: {
		        type : 'table',
		        columns : 2
		    },
			items: [{
					xtype : 'textfield',
					name : 'part_voucher_no',
//					labelStyle: 'color:blue;font-weight:bold;',
					fieldStyle: 'color:black;background:transparent;',
//					readOnly: true,
					maxLength: 24,
					maxLengthText: '编号长度不能超过24位',
					regex: /^\w+$/, 
					regexText: '编号只能由字母和数字组成！',
					selectOnFocus:true,  //得到焦点时自动选择文本
					readOnly: true,
					fieldLabel : '编号'
				}, {
					xtype : 'datefield',
					name : 'part_voucher_date',
					fieldLabel : '入库日期',
					format : 'Y-m-d H:i:s'
				}, {
					xtype: 'combo',
					name: 'acct_type',
					fieldLabel: '入库类型',
					minChars : 6,
					queryDelay: 300,
					triggerAction: 'all',
					store: Ext.create('XYDYOA.store.YhPartVoucherInData'),
					valueField : 'code',
					displayField : 'name',
					forceSelection : true,
					editable: false,
	//				typeAhead : true,
					queryMode : 'local'
				}, {
					xtype: 'textfield',
					name: 'remark',
					maxLength: 70,
					maxLengthText: '机器备注长度不能超过70位',
					fieldLabel: '备注'
				},{
					xtype: 'hidden',
					name: 'part_voucher_id'
				},{
					xtype: 'hidden',
					name: 'opt_emp'
				},{
					xtype: 'hidden',
					name: 'confirm_emp'
				},{
					xtype: 'hidden',
					name: 'confirm_date'
				},{
					xtype: 'hidden',
					name: 'confirm_flag'
		  		}]
	  	}]
	  	this.callParent(arguments);
  	}
})