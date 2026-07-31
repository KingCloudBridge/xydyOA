Ext.define('XYDYOA.view.cassette.YhCassetteOrderDetailCopy', {
    extend: 'Ext.window.Window',
    alias : 'widget.yhcassetteorderdetailcopy',
	title : '<span class="commoncss">复制订单</span>',
	layout : 'fit',
	width : 370,
	height : 200,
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
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 80,
				msgTaret : 'side',
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype: 'textfield',
				name: 'order_no',
				fieldLabel: '订单编号'
			},{
				xtype: 'textfield',
				name: 'cas_code',
				fieldLabel: '药盒颜色'
			},{
				xtype : 'hiddenfield',
				name : 'new_req_id',
				fieldLabel : 'new_req_id'
			}]
		}],
        this.buttons = [{
			text : '提交',
			action : 'submit'
		},{
			text : '关闭',
			scope : this,
			handler : this.close
		}];

        this.callParent(arguments);
    }

});