Ext.define('XYDYOA.view.market.EditProjectBid', {
	extend : 'Ext.window.Window',
	alias : 'widget.editprojectbid',
	title : '<span class="commoncss">招投标反馈</span>',
	layout : 'fit',
	width : 800,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	autoScroll : true,
	saveOrUpdate : '',
	initComponent : function() {
		this.items = [ {
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 80,
				msgTarget : 'side',
				width : 300
			},
			frame : true,
		    layout:'column',
			items: [{
	                bodyStyle: 'background:transparent;border:0px;',
	                columnWidth:.5,
	                layout: 'form',
	                xtype: 'fieldset',
	                title: '招标',
	                autoHeight: true,
	                style: 'margin-left: 20px;',
	                defaultType: 'textfield',
	                items:[
						{
							name : 'serial_no',
							fieldLabel : '编码',
							allowBlank : false,
							blankText : '不能为空！'
						}, {
							xtype : 'selector',
							name : 'bid_emp_name',
							fieldLabel : '负责人',
							allowBlank : false,
							hiddenName : 'bid_emp',
							store : Ext.create('XYDYOA.store.EmployeeData')
						},  {
							name : 'area',
							fieldLabel : '招标区域',
							blankText : '不能为空！'
						},{
							name : 'pre_link',
							fieldLabel : '招标链接',
							blankText : '不能为空！'
						},{
							name : 'pro_name',
							fieldLabel : '项目名称',
							allowBlank : false,
							blankText : '不能为空！'
						},{
							name : 'agecy',
							fieldLabel : '最终用户',
							blankText : '不能为空！'
						},{
							name : 'quantity',
							fieldLabel : '招标数量',
							blankText : '不能为空！'
						},{
							name : 'pre_amount',
							fieldLabel : '预算(万元)',
							blankText : '不能为空！'
						},{
							xtype : 'datefield',
							name : 'buy_start',
							fieldLabel : '购标起始',
							value:new Date(),
							blankText : '不能为空！',
							format : 'Y-m-d H:i:s'
						}, {
							xtype : 'datefield',
							name : 'buy_end',
							fieldLabel : '购标截至',
							blankText : '不能为空！',
							value:new Date(),
							format : 'Y-m-d H:i:s'
						}, {
							xtype : 'datefield',
							name : 'start_time',
							fieldLabel : '开始日期',
							blankText : '不能为空！',
							value:new Date(),
							format : 'Y-m-d H:i:s'
						}, {
							name : 'param_prefer',
							fieldLabel : '参数倾向',
							blankText : '不能为空！'
						},{
							xtype : 'datefield',
							name : 'submit_date',
							fieldLabel : '提交日期',
							value:new Date(),
							blankText : '不能为空！',
							format : 'Y-m-d H:i:s'
						}
	                ]
	            },{
	                bodyStyle: 'background:transparent;border:0px;',
	                columnWidth:.5,
	                layout: 'form',
	                xtype: 'fieldset',
	                title: '中标',
	                autoHeight: true,
	                style: 'margin-left: 20px;',
	                defaultType: 'textfield',
	                items:[{
							xtype : 'textfield',
							name : 'hit_link',
							fieldLabel : '中标链接'
						},{
							xtype : 'textfield',
							name : 'hit_company',
							fieldLabel : '中标公司'
						},{
							xtype : 'textfield',
							name : 'brand',
							fieldLabel : '中标品牌'
						},{
							xtype : 'textfield',
							name : 'total_price',
							fieldLabel : '中标总价'
						},{
							xtype : 'textfield',
							name : 'hit_quantity',
							fieldLabel : '中标数量'
						},{
							xtype : 'textfield',
							name : 'price',
							fieldLabel : '中标单价'
						},{
							xtype : 'textfield',
							name : 'model',
							fieldLabel : '型号'
						},{
							xtype : 'textfield',
							name : 'explanation',
							fieldLabel : '说明'
						},{
							xtype : 'textfield',
							name : 'discard',
							fieldLabel : '废标'
						},{
							xtype : 'datefield',
							name : 'finish_date',
							fieldLabel : '完成日期',
							value:new Date(),
							blankText : '不能为空！',
							format : 'Y-m-d H:i:s'
						},{
							xtype : 'filefield',
							name : 'attachment',
							fieldLabel : '附件',
							buttonText : '浏览',
							emptyText: '保持空将不会更改已保存的附件'
						},{
							xtype : 'hiddenfield',
							name : 'file_name',
							value : '-1'
						} 
	                ]
	            }
	         ]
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