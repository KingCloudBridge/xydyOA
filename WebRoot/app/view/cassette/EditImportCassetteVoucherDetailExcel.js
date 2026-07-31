Ext.define('XYDYOA.view.cassette.EditImportCassetteVoucherDetailExcel', {
    extend: 'Ext.window.Window',
    alias : 'widget.editimportcassettevoucherdetailexcel',
	title : '<span class="commoncss">导入添加药盒</span>',
	layout : 'fit',
	width : 370,
	height : 140,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	casCode : '',
//	animateTarget : Ext.getBody(),
    saveOrUpdate:'',
    initComponent: function() {
        this.items = [{
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				msgTaret : 'side',
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype: 'filefield',
				name: 'excel',
				action: 'put',
				fieldLabel: '导入药盒',
				emptyText: '.xlsx',
				buttonText: '浏览'
			},{
				xtype: 'displayfield',
				name: 'cas_code',
				fieldLabel: '药盒类型'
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