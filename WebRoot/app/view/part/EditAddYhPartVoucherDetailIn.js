Ext.define('XYDYOA.view.part.EditAddYhPartVoucherDetailIn', {
	extend: 'Ext.window.Window',
	alias: 'widget.editaddyhpartvoucherdetailin',
	title: '<span class="commoncss">添加零件</span>',
	layout: 'fit',
	width: 500,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
	saveOrUpdate: '',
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
			items: [{
				xtype : 'combo',
				fieldLabel : '零件类型名称',
				name : 'part_code',
				editable : false,
				store : Ext.create('XYDYOA.store.YhpartinfoData'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank: false,
				blankText: '零件类型不能为空',
				emptyText: '请选择...',
				value : '' 
			},{
				xtype : 'combo',
				fieldLabel : '零件规格',
				name : 'part_spec',
//				editable : false,
				typeAhead: true,
				store : 'YhPartGGType',
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank: false,
				blankText: '零件规格不能为空',
				emptyText: '请输入...',
				forceSelection: true,	//限制为列表中的某个值
				value : ''
			}, {
				xtype : 'displayfield',
				name : 'qty_max',
				colspan : 2,
				width : null,
				fieldStyle : 'padding-left:64px;color:blue;font-size:11px;'
			},{
				xtype: 'numberfield',
				name: 'part_qty',
				fieldLabel: '零件数量',
				allowBlank: false,
				blankText: '零件数量不能为空',
				minValue: 1,
				maxValue: 10000,
				allowDecimals:false,  //不允许输入小数
			    nanText:"请输入有效数字", //无效数字提示
			    allowNegative:false       //不允许输入负数
			},{
				xtype: 'textarea',
				name: 'part_desc',
				fieldLabel: '零件备注'
			},{
				xtype: 'hidden',
				name: 'part_voucher_id'
			}]
		}],
		this.buttons = [
			{
                text: '添加',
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