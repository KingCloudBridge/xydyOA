Ext.define('XYDYOA.view.dict.EditDictProject', {
    extend: 'Ext.window.Window',
    alias : 'widget.editdictproject',
	title : '<span class="commoncss">修改产品信息</span>',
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
								blankText : '产品编码不能为空！',
								fieldLabel : '产品编码',
								//readOnly : true,
								name : 'code'
							}, {

								xtype : 'textfield',
								allowBlank : false,
								blankText : '产品名称不能为空！',
								fieldLabel : '产品名称',
								name : 'name'
							}, {
								xtype : 'textfield',
								allowBlank : false,
								blankText : '产品厂家不能为空！',
								fieldLabel : '产品厂家',
								name : 'product_manufacturers'
							}, {
								xtype : 'textarea',
								allowBlank : false,
								blankText : '授权书内容！',
								fieldLabel : '授权书内容',
								name : 'agency_auth'
							},{
								xtype : 'textarea',
								allowBlank : false,
								blankText : '备注！',
								fieldLabel : '备注',
								name : 'memo'
							}, {
								xtype : 'textfield',
								fieldLabel : '拼音编码',
								name : 'py_code'
							}, {
								xtype : 'textfield',
								fieldLabel : '自定义编码',
								name : 'd_code'
							},{
								xtype : 'combo',
								name : 'deleted_flag',
								fieldLabel : '是否停用',
								minChars : 6,
								queryDelay : 300,
								triggerAction : 'all',
								store : 'Public',
								valueField : 'code',
								displayField : 'name',
								editable : false,
								typeAhead : false,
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