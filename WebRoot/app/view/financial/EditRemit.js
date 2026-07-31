Ext.define('XYDYOA.view.financial.EditRemit', {
    extend: 'Ext.window.Window',
    alias : 'widget.editremit',
	title : '<span class="commoncss">回款认领</span>',
	layout : 'fit',
	width : 380,
	height : 280,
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
							width : 300
						},
						bodyPadding : 5,
						frame : true,
		                items: [{
								xtype : 'textfield',
								allowBlank : false,
								hidden:true,
								name : 'remit_id'
							},{

								xtype : 'displayfield',
								fieldLabel : '回款公司',
								name : 'remit_company'
							},{

								xtype : 'numberfield',
								fieldLabel : '认领金额',
								name : 'claim_amount'
							},{

								xtype : 'textfield',
								allowBlank : false,
								blankText : '最终客户不能为空！',
								fieldLabel : '最终客户',
								name : 'agency'
							}, {
								xtype : 'textfield',
								fieldLabel : '摘要',
								name : 'remark'
							}, {
								xtype : 'textfield',
								hidden:true,
								name : 'claim_code',
								value:Ext.util.Cookies.get('userId')
							}, {
								xtype : 'textfield',
								hidden:true,
								name : 'claim_emp',
								value:Ext.util.Cookies.get('empName')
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