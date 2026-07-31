Ext.define('XYDYOA.view.dict.EditDictCProject', {
    extend: 'Ext.window.Window',
    alias : 'widget.editdictcproject',
	title : '<span class="commoncss">修改项目信息</span>',
	layout : 'fit',
	width : 380,
	height : 300,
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
								xtype : 'hiddenfield',
								name : 'prj_code'
							}, {
								xtype : 'textfield',
								allowBlank : false,
								fieldLabel : '项目名称',
								name : 'prj_name'
							}, {
								xtype : 'textfield',
								fieldLabel : '项目别名',
								maxLength: 50,
								maxLengthText: '别名不能超过50个字符',
								name : 'prj_alias'	
							},{
								xtype : 'selector',
								name : 'hosp_name',
								fieldLabel : '医疗机构',
								hiddenName : 'hosp_code',
								store : Ext.create('XYDYOA.store.AgencyData')
							},{
								xtype : 'selector',
								name : 'agent_name',
								fieldLabel : '代理商',
								hiddenName : 'agent_code',
								store : Ext.create('XYDYOA.store.AgencyData')
							},{
								xtype : 'selector',
								name : 'team_name',
								fieldLabel : '项目团队',
								hiddenName : 'team_code',
								store : Ext.create('XYDYOA.store.TeamMemberData')
							},{
								xtype : 'textfield',
								fieldLabel : '拼音简码',
								name : 'py_code'
							},{
								xtype : 'combo',
								name : 'status',
								fieldLabel : '是否启用',
								minChars : 6,
								queryDelay : 300,
								triggerAction : 'all',
								store : 'Public',
								valueField : 'code',
								displayField : 'name',
								forceSelection : true,
								typeAhead : true,
								value : '0',
								queryMode : 'local'
							},{
								xtype : 'combo',
								name : 'reg_flag',
								fieldLabel : '是否报备',
								minChars : 6,
								queryDelay : 300,
								triggerAction : 'all',
								store : 'Public',
								valueField : 'code',
								displayField : 'name',
								forceSelection : true,
								typeAhead : true,
								value : '0',
								queryMode : 'local'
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