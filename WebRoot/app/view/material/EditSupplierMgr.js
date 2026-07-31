Ext.define('XYDYOA.view.material.EditSupplierMgr',{
	extend: 'Ext.window.Window',
	alias: 'widget.editsuppliermgr',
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
		                items: [ {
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
								allowBlank : false,
								blankText : '名称不能为空！',
								fieldLabel : '名称',
								name : 'name'
							},{

								xtype : 'textfield',
								allowBlank : false,
								blankText : '名称不能为空！',
								fieldLabel : '内部名称',
								name : 'alias'
							},{
								xtype : 'textfield',
								fieldLabel : '规格',
								name : 'spec'
							},{
								xtype : 'numberfield',
								name : 'amount',
								fieldLabel : '入库数量'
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
								fieldLabel : '备注',
								name : 'memo'
							},{
								xtype : 'hiddenfield',
								name : 'id'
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