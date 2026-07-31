Ext.define('XYDYOA.view.market.EditWorkLogs', {
    extend: 'Ext.window.Window',
    alias : 'widget.editworklogs',
	title : '<span class="commoncss">修改日志信息</span>',
	layout : 'fit',
	width : 480,
	height : 500,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
    saveOrUpdate:'',
    initComponent: function() {
        this.items = [{
		                xtype: 'form',
		                fieldDefaults : {
							labelSeparator : ':',
							labelWidth : 80,
							msgTarget : 'side',
							width : 400
						},
						bodyPadding : 5,
						frame : true,
		                items: [{
								xtype : 'hiddenfield',
								name : 'id'
							}, {
								xtype : 'textfield',
								fieldLabel : '员工名称',
								readOnly : true,
								name : 'name'
							}, {
								xtype : 'selector',
								name : 'agency_name',
								fieldLabel : '客户信息',
								gridWidth : 320,
								hiddenName : 'agency_code',
								store : Ext.create('XYDYOA.store.AgencyFilterData')
								
//								xtype : 'combo',
//								name : 'agency_code',
//								fieldLabel : '客户信息',
//								editable : false,
//								store : 'DictAgency',
//								displayField : 'agency_name',
//								valueField : 'agency_code',
//								queryMode : 'local'
							},  {
								xtype : 'selector',
								name : 'cont_name',
								fieldLabel : '联系人名称',
								gridWidth : 320,
								hiddenName : 'cont_code',
								store : Ext.create('XYDYOA.store.ContactsFilterData')
								
//								xtype : 'combo',
//								name : 'cont_code',
//								fieldLabel : '联系人名称',
//								editable : false,
//								store : 'DictContacts',
//								displayField : 'cont_name',
//								valueField : 'cont_code',
//								queryMode : 'local'
							},  {
								xtype : 'textfield',
								fieldLabel : '日志主题',
								name : 'log_title'
							}, {
								xtype : 'textarea',
								labelWidth : 55,
								width : 450,
								height : 300,
								grow : true,
								fieldLabel : '日志内容',
								name : 'log_content'
							}, {
								xtype : 'hidden',
								name : 'emp_code'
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