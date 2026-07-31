Ext.define('XYDYOA.view.cassette.YhCasInStoreType', {
    extend: 'Ext.window.Window',
    alias : 'widget.yhcasinstoretype',
	title : '<span class="commoncss">审核入库单-选择种类</span>',
	layout : 'fit',
	width : 370,
	height : 150,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
// animateTarget : Ext.getBody(),
    saveOrUpdate:'',
    initComponent: function() {
        this.items = [{
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 80,
				msgTaret : 'side',
			},
			bodyPadding : 5,
			frame : true,
			items : [{
			    xtype: "radiogroup",
			    fieldLabel: "是否是付费药盒",			  
			    vertical: false,
			    items: [
			        {
			            boxLabel: "入成品库",
			            name: "store_type",
			            inputValue: "2",
			            checked: true
			        },{
			            boxLabel: "入二次库",
			            name: "store_type",
			            inputValue: "3"
			        }
			    ],
			
			},{
				xtype:'hidden',
				name:'whether_pay'				
			}]
		}],
        this.buttons = [{
            text: '审核',
            action : 'confirm'
        },{
            text: '关闭',
            scope: this,
            handler: this.close
          }
        ];

        this.callParent(arguments);
    }

});