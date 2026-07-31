Ext.define('XYDYOA.view.dict.EditDictTeamMember', {
    extend: 'Ext.window.Window',
    alias : 'widget.editdictteammember',
	title : '<span class="commoncss">修改项目团队信息</span>',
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
//	animateTarget : Ext.getBody(),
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
								xtype : 'hiddenfield',
								name : 'team_code'
							}, {
								xtype : 'selector',
								allowBlank : false,
								name : 'emp_name',
								fieldLabel : '团队成员',
								hiddenName : 'emp_code',
								store : Ext.create('XYDYOA.store.EmployeeData')
							}, {
								xtype : 'textfield',
								allowBlank : false,
								blankText : '项目团队名称不能为空！',
								fieldLabel : '团队名称',
								name : 'team_name'
							}, {
								xtype : 'textfield',
								fieldLabel : '角色描述',
								name : 'role_desc'
							},{
								xtype : 'textfield',
								fieldLabel : '拼音编码',
								name : 'py_code'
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