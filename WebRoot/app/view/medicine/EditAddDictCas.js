Ext.define('XYDYOA.view.medicine.EditAddDictCas',{
	extend: 'Ext.window.Window',
	alias: 'widget.editadddictcas',
	title: '<span class="commoncss">新建字典项</span>',
	layout: 'fit',
	width: 380,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
	voucherId:'',
	initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:40,
				labelAlign: 'left',
				msgTaret: 'side',
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items:[
				{
					xtype : 'textfield',
					name : 'catalog',
					fieldLabel : '字典分类名'
				},{
					xtype : 'textfield',
					name : 'code',
					fieldLabel : '字典项代码',
				},{
					xtype : 'textfield',
					allowBlank : false,
					blankText : '字典名称不能为空！',
					fieldLabel : '字典名称',
					name : 'name'
				},{
					xtype : 'textfield',
					fieldLabel : '拼音编码',
					name : 'py_code',
					editable :true
				},{
					xtype : 'textfield',
					name : 'dict_desc',
					fieldLabel : '备注'
				}
				,{
					xtype : 'hidden',
					name : 'codeHidden'
				},{
					xtype : 'hidden',
					name : 'catalogHidden'
				}
			]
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
})