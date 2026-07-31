Ext.define('XYDYOA.view.market.EditMarketAgencyAuth', {
    extend: 'Ext.window.Window',
    alias : 'widget.editmarketagencyauth',
	layout : 'fit',
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : true,
	closable : true,
    saveOrUpdate:'',
    initComponent: function() {
        this.items = [{
		                xtype: 'form',
		                fieldDefaults : {
							labelSeparator : ':',
							labelWidth : 80,
							msgTarget : 'side',
							width : 300
						},
						bodyPadding : 5,
						frame : true,
		                items: [{
								xtype : 'selector',
								allowBlank : false,
								name : 'agency_name',
			        			fieldLabel : '代理商名称',
			        			hiddenName : 'agency_code',
			        			store : Ext.create('XYDYOA.store.DealerData')
							},{
									xtype : 'selector',
									allowBlank : false,
									name : 'prj_name',
				        			fieldLabel : '项目名称',
				        			hiddenName : 'prj_code',
				        			store : Ext.create('XYDYOA.store.ProjectData')
								},{
								    xtype: 'radiogroup',
								    fieldLabel: '授权方式',
								    vertical: false,
								    items: [
								        {
								            boxLabel: "区域授权",
								            name: "auth_type",
								            inputValue: "0"
								        },
								        {
								            boxLabel: "项目授权",
								            name: "auth_type",
								            inputValue: "1"
								        }
								    ]
								}, {
									xtype : 'datefield',
									name : 'auth_bdate',
									fieldLabel : '开始日期',
									format : 'Y-m-d H:i:s',
									editable : false
								}, {
									xtype : 'datefield',
									name : 'auth_edate',
									fieldLabel : '截止日期',
									format : 'Y-m-d H:i:s',
									editable : false
								}, {
									xtype : 'textareafield',
									name : 'auth_content',
									fieldLabel : '授权内容'
								}, {
									xtype : 'textareafield',
									name : 'auth_desc',
									fieldLabel : '备注'
								},{
									xtype : 'filefield',
									name : 'auth_img',
									fieldLabel : '授权附件',
									buttonText : '浏览',
									emptyText: '保持空将不会更改已保存的图片'
								},{
									xtype : 'selector',
									allowBlank : false,
									name : 'sign_emp_name',
				        			fieldLabel : '授权人',
				        			hiddenName : 'sign_emp',
				        			store : Ext.create('XYDYOA.store.EmployeeData')
								},{
									xtype : 'hiddenfield',
									name : 'sign_date',
									fieldLabel : '授权日期'
								},{
									xtype : 'textfield',
									name : 'delivery_info',
									fieldLabel : '快递信息'
								},{
									xtype : 'selector',
									allowBlank : false,
									name : 'request_emp_name',
				        			fieldLabel : '申请人',
				        			hiddenName : 'request_emp',
				        			store : Ext.create('XYDYOA.store.EmployeeData')
								},{
									xtype : 'datefield',
									name : 'request_date',
									fieldLabel : '批准日期',
									format : 'Y-m-d H:i:s',
									editable : false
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
});