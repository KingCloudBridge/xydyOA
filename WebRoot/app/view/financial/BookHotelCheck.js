Ext.define('XYDYOA.view.financial.BookHotelCheck', {
	extend : 'Ext.form.Panel',
	alias : 'widget.bookhotelcheck',
	region: 'center',
	columnLines: true,
	collapsible: true,
	layout: 'border',
	split: true,
	height: 300,
	frame: true,
	initComponent : function() {
		this.items = [ {
			xtype: 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 40,
				msgTaret : 'side',
				labelAlign : 'left',
				margin : '2 15 2 15',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			layout : {
				type : 'table',
				columns : 2
			},
			items : [{
				xtype: 'textfield',
				name : 'hotel_name',
		        fieldLabel: '酒店名称',
//		        allowBlank: false
			}, {
				xtype: 'textfield',
				name : 'hotel_addr',
		        fieldLabel: '酒店地址',
//		        allowBlank: false
			}, {
				xtype: 'textfield',
				name : 'hotel_tel',
		        fieldLabel: '酒店电话',
//		        allowBlank: false
			}, {
				xtype: 'textfield',
				name : 'hotel_href',
		        fieldLabel: '酒店链接',
				regex: /^http:\/\//,
				regexText: '请输入以http为开头的网址'
			}, {
				xtype: 'textfield',
				name : 'hotel_room',
		        fieldLabel: '房型',
			}, {
				xtype: 'textfield',
				name : 'hotel_price',
		        fieldLabel: '价格',
			},{
				xtype : "combo",
				fieldLabel : "是否含早",
				name : 'breakfast_flag',
				displayField : 'name',
				valueField : 'value',
				typeAhead : false,
				editable : false,
				store : Ext.create('Ext.data.Store', {
					fields : [ 'value', 'name' ],
					data : [ {
						"value" : "0",
						"name" : "无"
					}, {
						"value" : "1",
						"name" : "单早"
					}, {
						"value" : "2",
						"name" : "双早"
					} ]
				})
			}, {
				xtype: 'datetimefield',
				name : 'keep_time',
		        fieldLabel: '保留时间',
		        format : 'Y-m-d H:i:s',
//		        allowBlank: false
			}, {
				xtype : "combo",
				fieldLabel : "付款方式",
				name : 'payment',
				displayField : 'name',
				valueField : 'value',
				value : '0',
				typeAhead : false,
				editable : false,
				store : Ext.create('Ext.data.Store', {
					fields : [ 'value', 'name' ],
					data : [ {
						"value" : "0",
						"name" : "到店自付"
					}, {
						"value" : "1",
						"name" : "行政已付"
					}]
				})
			}, {
				xtype: 'textfield',
				name : 'distance',
		        fieldLabel: '距离备注'
			}, {
				xtype : 'hidden',
				name : 'id'
			} , {
				xtype : 'hidden',
				name : 'emp_code'
			}, {
				xtype : 'hidden',
				name : 'emp_name'
			}, {
				xtype : 'hidden',
				name : 'city'
			}, {
				xtype : 'hidden',
				name : 'destination'
			}, {
				xtype : 'hidden',
				name : 'arrival_date'
			}, {
				xtype : 'hidden',
				name : 'leave_date'
			}, {
				xtype : 'hidden',
				name : 'live_days'
			}, {
				xtype : 'hidden',
				name : 'arrival_time'
			}, {
				xtype : 'hidden',
				name : 'live_persons'
			}, {
				xtype : 'hidden',
				name : 'receive_phone'
			}, {
				xtype : 'hidden',
				name : 'private_price'
			}, {
				xtype : 'hidden',
				name : 'remark'
			},{
				xtype : 'hidden',
				name : 'occ_time'
			}]
		} ]
		this.callParent(arguments);
	}
})