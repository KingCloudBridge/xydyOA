Ext.define('XYDYOA.view.financial.ImportExcel', {
    extend: 'Ext.window.Window',
    alias : 'widget.importexcel',
	title : '<span class="commoncss">导入详情</span>',
	layout : 'fit',
	width : 370,
	height : 100,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
    initComponent: function() {
        this.items = [{
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 80,
				msgTaret : 'side'
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype: 'filefield',
				name: 'excel',
				action: 'put',
				fieldLabel: '导入Excel',
				emptyText: '.xlsx',
				buttonText: '浏览'
			}]
		}],
        this.buttons = [{
                text: '关闭',
                scope: this,
                handler: this.close
            }
        ];

        this.callParent(arguments);
    }

});