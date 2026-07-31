Ext.define('XYDYOA.view.cassette.EditOrderInfo', {
	extend: 'Ext.form.Panel',
	alias: 'widget.editorderinfo',
	region: 'north',
	maximized : true,
//	width: '100%',
	height: 80,
	layout:'fit',
	initComponent: function() {
	  	this.items = [{
	  		xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
 				lableWidth: 10,
 				msgTaret: 'side',
 				labelAlign : 'left',
 				margin: '2 10 2 10',
 				width: 200
			},
			bodyPadding: 5,
			frame: true,
			layout: {
		        type : 'table',
		        columns : 6
		    },
			items: [{
					xtype : 'textfield',
					name : 'order_no',
					readOnly: true,
					fieldLabel : '订单编号'
				}, {
				    xtype: "radiogroup",
				    fieldLabel: "是否是付费药盒",
				    vertical: false,
				    items: [
				        {
				            boxLabel: "是",
				            name: "whether_pay",
				            inputValue: "1"
				        },{
				            boxLabel: "否",
				            name: "whether_pay",
				            inputValue: "0",
				        }
				    ],
				},  {
					xtype : 'selector',
					name : 'hosp_name',
					fieldLabel : '医院',
					hiddenName : 'hosp_code',
					readOnly: true,
					store : Ext.create('XYDYOA.store.AgencyData')			
				}, {

					xtype : 'combo',
					fieldLabel : '机器种类',
					name : 'machine_type',
					editable : false,
					store : Ext.create('XYDYOA.store.DictCAtfType'),
					displayField : 'name',
					queryMode : 'local',
					allowBlank : true,
					value : ''
					
				},  {
					xtype : 'textfield',
					fieldLabel : '机器数量',
					name : 'machine_qty'
				} ,{
				    xtype: "radiogroup",
				    fieldLabel: "订单类型",
				    vertical: false,
				    items: [
				        {
				            boxLabel: "首批",
				            name: "order_type",
				            inputValue: "0"
				        },{
				            boxLabel: "增订",
				            name: "order_type",
				            inputValue: "1",
				        }
				    ],
				
				},{
					xtype : 'datefield',
					name : 'order_date',
					fieldLabel : '订单日期',
					format : 'Y-m-d H:i:s',
					editable : false,
					value:''
				}, {
					xtype : 'datefield',
					fieldLabel : '预计发货日期',
					name : 'plan_ship_date',
					value : '',
					format : 'Y-m-d H:i:s'
				},{
					
					xtype : 'datefield',
					fieldLabel : '药样提供日期',
					value : '',
					format : 'Y-m-d H:i:s',
					name : 'drug_sample_date'
				},{
					xtype : 'textfield',
					fieldLabel : '药样数量',
					name : 'drug_sample',
					value : '',
				},{
					xtype : 'textfield',
					fieldLabel : '备注',
					name : 'remark'
				},{
					xtype : 'selector',
					name : 'order_emp',
					fieldLabel : '工程师',
					hiddenName : 'order_emp',
					store : Ext.create('XYDYOA.store.EmployeeData'),
	                allowBlank: false,
					blankText: '工程师名不能为空',
				},{
					xtype : 'hidden',
					name : 'req_id',
				},{
					xtype : 'hidden',
					name : 'order_status',
				},{
					xtype : 'hidden',
					name : 'confirm_flag',
				},{
					xtype : 'hidden',
					name : 'order_emp',
				},{
					xtype : 'hidden',
					name : 'cas_code',
				},{
					xtype : 'hidden',
					name : 'form_emp',
				},{
					xtype : 'hidden',
					name : 'store_type',
				}]
	  	}]
	  	this.callParent(arguments);
  	}
})