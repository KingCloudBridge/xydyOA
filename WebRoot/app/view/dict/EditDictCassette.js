Ext.define('XYDYOA.view.dict.EditDictCassette', {
    extend: 'Ext.window.Window',
    alias : 'widget.editdictcassette',
//	title : '<span class="commoncss">修改部门信息</span>',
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
								xtype : 'textfield',
								allowBlank : false,
								blankText : '部门编码不能为空！',
								fieldLabel : '部门编码',
								//readOnly : true,
								name : 'catalog'
							}, {

								xtype : 'textfield',
								allowBlank : false,
								blankText : '部门名称不能为空！',
								fieldLabel : '部门名称',
								name : 'code'
							}, {
								xtype : 'textfield',
								fieldLabel : '拼音编码',
								name : 'name'
							}, {
								xtype : 'textfield',
								fieldLabel : '自定义编码',
								name : 'py_code'
							},{
								xtype : 'combo',
								name : 'dict_desc',
								fieldLabel : '是否停用',
//								minChars : 6,
//								queryDelay : 300,
//								triggerAction : 'all',
//								store : 'Public',
//								valueField : 'code',
//								displayField : 'name',
//								editable : false,
//								typeAhead : false,
//								value : '0',
//								queryMode : 'local'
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