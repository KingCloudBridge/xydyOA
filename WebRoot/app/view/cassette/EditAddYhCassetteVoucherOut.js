Ext.define('XYDYOA.view.cassette.EditAddYhCassetteVoucherOut',{
	extend: 'Ext.form.Panel',
	alias: 'widget.editaddyhcassettevoucherout',
    region: 'center',
//	width: '400',
//	height : '50%',
	layout: 'fit',
	voucherId:'',
	initComponent: function() {
		this.items = [{
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:40,
				labelAlign: 'left',
				msgTaret: 'side',
				width: 100
			},
			bodyPadding: 5,
			frame: true,
			items:[
			{
				xtype : 'combo',
				fieldLabel : '出库类型',
				name : 'acct_type',
				editable : false,
				store: Ext.create('XYDYOA.store.YhCasVoucherOutData'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : true,
				colspan : 2,
				labelWidth : 65,
				width : 230,
				value : '20'
			},
			{
				xtype : 'combo',
				fieldLabel : '药盒颜色',
				name : 'cas_code',
				editable : false,
				store : new Ext.data.SimpleStore({
							fields : ['code','name'],
							data : [ [ 'L', '蓝色药盒' ], [ 'Z', '棕色药盒' ]]
							}),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : true,
				labelWidth : 65,
				width : 230,
				allowBlank : false,
				blankText : '该项为必填项',
				emptyText: '请选择...'
			},
			{
				xtype: 'datetimefield',
				name: 'voucher_date',
				fieldLabel: '出库日期',
				format: 'Y-m-d H:i:s',
				labelWidth : 65,
				width : 230
			},
			{
				xtype : 'textfield',
				name : 'order_no',
				fieldLabel : '订单编号',
				labelWidth : 65,
				width : 230,
				readOnly : true
			},{
				xtype : 'combo',
				fieldLabel : '药盒种类',
				name : 'store_type',
				editable : false,
				store : new Ext.data.SimpleStore({
							fields : ['code','name'],
							data : [ [ '1', '成品' ], [ '2', '返回品' ], [ '3', '二次库' ]]
							}),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : true,
				labelWidth : 65,
				width : 230,
				value : '1'
			},{
				xtype : 'textareafield',
				name : 'voucher_desc',
				fieldLabel : '备注',
				labelWidth : 65,
				width : 230
			},{
				xtype : 'textareafield',
				name : 'asm_id',
				labelWidth : 65,
				width : 230,
				hidden : true
			}]
		}],
		this.buttons = [
			{
                text: '保存',
                action: 'save'
            }
      	];
        this.callParent(arguments);
	}
})