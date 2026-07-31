/**
 *项目进度明细费用记录编辑视图
 * @author Pumbaa
 * @2015-6-18 10:30:32
 */
Ext.define('XYDYOA.view.market.EditProjectRecordCharge', {
	extend : 'Ext.window.Window',
	alias : 'widget.editprojectrecordcharge',
	title : '<span class="commoncss">添加项目进度费用记录</span>',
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
//	animateTarget : Ext.getBody(),
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [ {
				xtype : 'combo',
				name : 'amount_type',
				fieldLabel : '类别',
				store : new Ext.data.SimpleStore(
				{
					fields : ['code','name'],
					data : [ [ '1', '交通费' ], [ '2', '招待费' ], ]
				}),
				valueField : 'code',
				displayField : 'name',
				editable : false,
				queryMode : 'local',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'numberfield',
				name : 'amount',
				fieldLabel : '费用',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'textfield',
				name : 'amount_desc',
				fieldLabel : '摘要',
				allowBlank : false,
				blankText : '不能为空！'
			}, {
				xtype : 'datefield',
				name : 'create_time',
				fieldLabel : '发生时间',
				allowBlank : false,
				blankText : '不能为空！',
				format : 'Y-m-d H:i:s'
			}, {
				xtype : 'hiddenfield',
				name : 'record_id',
				value : '-1'
			} ]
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