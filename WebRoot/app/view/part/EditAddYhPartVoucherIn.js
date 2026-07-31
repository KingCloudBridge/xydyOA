Ext.define('XYDYOA.view.part.EditAddYhPartVoucherIn',{
	extend: 'Ext.window.Window',
	alias: 'widget.editaddyhpartvoucherin',
	title: '<span class="commoncss">零件入库单</span>',
	layout: 'fit',
	width: 380,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
	saveOrUpdate:'',
	initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:40,
				labelAlign: 'left',
				msgTarget: 'side',
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items:[
			{
				xtype : 'textfield',
				name : 'part_voucher_no',
				labelStyle: 'color:blue;font-weight:bold;',
				fieldStyle: 'color:black;background:transparent;',
				readOnly: true,
				fieldLabel : '编号(*)'
			},
			{
				xtype : 'datefield',
				name : 'part_voucher_date',
				fieldLabel : '入库日期',
				format : 'Y-m-d',
				allowBlank: false,
				blankText: '入库日期不能为空',
				value: new Date()
//				maxValue: new Date()
			},
			{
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
				allowBlank: false,
				blankText: '入库类型不能为空',
				queryMode : 'local',
				value: '11'
//			},
//			{
//				xtype : 'textfield',
//				name : 'purchase_no',
//				fieldLabel : '零件采购单编号'
			},
			{
				xtype: 'textarea',
				name: 'remark',
				maxLength: 70,
				maxLengthText: '机器备注长度不能超过70位',
				fieldLabel: '备注'
			},
			{
				xtype: 'hidden',
				name: 'opt_emp'
//			},
//			{
//				xtype: 'hidden',
//				name: 'purchase_id'
			},
			{
				hidden: false,
				xtype : 'grid',
				store: 'YhPartPurchaseInfoByID',
				region : 'east',
	            selType : "checkboxmodel",
	            height: 200,
	            selModel: { selType:'checkboxmodel' },
				columns : [ {
					xtype : 'gridcolumn',
					dataIndex : 'purchase_date',
					header : '零件采购日期',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'purchase_no',
					header : '零件采购单号',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'remark',
					header : '采购摘要',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'purchase_emp',
					header : '采购人员',
					sortable : true,
					flex : 1
				}]
			
			}]
		}],
		this.buttons = [
			{
                text: '保存',
                action: 'save'
            },
            {
                text: '取消',
                scope: this,
                handler: this.close
            }
      	];
            this.callParent(arguments);
	}
})