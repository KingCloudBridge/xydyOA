Ext.define('XYDYOA.view.cassette.EditCassetteAssembleInfo',{
	extend: 'Ext.window.Window',
	alias: 'widget.editcassetteassembleinfo',
	title : '<span class="commoncss">生成药盒装配单</span>',
	layout : 'fit',
	width : 1300,
	height : 610,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	reqId : '',
	tbar: [{
		xtype: 'panel',
		frame : true,
		items:[{
				xtype: 'form',
				frame : true,
				layout: {
			        type: 'table',
			        columns: 7
				    },
			    defaults : {labelAlign : 'right'},
				items:[{
					xtype : 'selector',
					name : 'hosp_name',
					fieldLabel : '医院',
					hiddenName : 'hosp_code',
					store : Ext.create('XYDYOA.store.AgencyData'),
					margin:2,
					labelWidth : 40
				},{
					xtype: "combo",
				    fieldLabel: "订单完成状态",
				    vertical: false,
				    name:'order_status',
				    store: Ext.create('Ext.data.Store', {
			        fields: ['value', 'name'],
			        data: [
			        {"value":"0","name":"未开始装配"},
			        {"value":"1","name":"正在装配"},
			        {"value":"2","name":"部分装配完成"},
			        {"value":"3","name":"部分发货完成"},
			        {"value":"4","name":"全部发货完成"},
			               ]
			         }),
			         displayField: 'name',
					 valueField: 'value',
					 labelWidth : 80,
					 typeAhead:false,
					 margin:2,
					 editable:false 
					 },{
					xtype: 'button', 
					text: '查询',
					action: 'query',
					margin:2,
					width : 60
					 },{
					xtype: 'button', 
					text: '重置',
					action: 'reset',
					margin:2,
					width : 60
				 },{
					 xtype:'hidden',
					 name : "confirm_flag",
					 value : '1'
				 },{
					 xtype:'hidden',
					 name : "cas_code",
					 value : 'L'
				 },{
					 xtype:'hidden',
					 name:"ship_status",
					 value : '4'
				 }]				
			 }]
		},'->',{
			xtype: 'button', 
			margin:5,
			text: '生成装配单',
			action: 'generate',
			width : 70
		  },{
			xtype: 'button', 
			margin:5,
			text: '关闭',
			action: 'close',
			width : 70
			  },],
	initComponent : function(){
		this.items = [{
			items : [{
				xtype : 'editasmcasorderinfo'
			},{
				xtype : 'casorderdet'
			}]
		}];
		this.callParent(arguments);
	
	}
})