Ext.define('XYDYOA.view.dict.EditAgencyInfo',{
	extend: 'Ext.window.Window',
    alias : 'widget.editagencyinfo',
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
			xtype : 'form',
			fieldDefaults: {
				labelSeparator: ':',
				labelWidth: 80,
				msgTarget: 'side',
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items: [{
				xtype: 'hiddenfield',
				name: 'agency_code'
			},{
				xtype : 'htmleditor',
				height : 600,
				name : 'agency_info',
				anchor:'100%'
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