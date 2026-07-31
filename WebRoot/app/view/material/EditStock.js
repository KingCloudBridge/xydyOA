Ext.define('XYDYOA.view.material.EditStock', {
	extend : 'Ext.window.Window',
	alias : 'widget.editstock',
	title : '<span class="commoncss">库存明细</span>',
	layout : 'fit',
	width : 380,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	autoScroll : true,
	initComponent : function() {
		this.items = [{
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [{
						xtype: 'combo',
						name: 'kind',
						fieldLabel: '分类',
						minChars: 6,
						queryDelay : 300,
						triggerAction : 'all',
						store : new Ext.data.SimpleStore(
						{
							fields : ['code','name'],
							data : [  [ '1', '设备' ],[ '2', '耗材' ] ,[ '3', '其他' ]]
						}),
						valueField : 'name',
						displayField : 'name',
						forceSelection : true,
						typeAhead : true,
						value : '2',
						queryMode : 'local'
					},{
						xtype : 'textfield',
						name : 'name',
						fieldLabel : '名称'
					},{
						xtype : 'textfield',
						name : 'spec',
						fieldLabel : '规格'
					},{
						xtype : 'numberfield',
						name : 'amount',
						fieldLabel : '数量'
					},{
						xtype: 'combo',
						name: 'unit',
						fieldLabel: '单位',
						minChars: 6,
						queryDelay : 300,
						triggerAction : 'all',
						store : new Ext.data.SimpleStore(
						{
							fields : ['code','name'],
							data : [  [ '1', '卷' ],[ '2', '袋' ],[ '3', '台' ] ]
						}),
						valueField : 'name',
						displayField : 'name',
						forceSelection : true,
						typeAhead : true,
						value : '2',
						queryMode : 'local'
					},{
						xtype : 'textfield',
						name : 'lot_no',
						fieldLabel : '批号'
					},{
						xtype : 'textarea',
						grow: true,
						name : 'memo',
						fieldLabel : '备注'
					},{
						xtype : 'hiddenfield',
						name : 's_id'
					}]
		} ], this.buttons = [ {
			text : '保存',
			action : 'save'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});