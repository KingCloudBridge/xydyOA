Ext.define('XYDYOA.view.financial.BookHotelSubmit', {
	extend : 'Ext.form.Panel',
	alias : 'widget.bookhotelsubmit',
	refion : 'center',
	width : '100%',
	height : '50%',
	editable : '',
	// tbar: [{
	// xtype: 'button',
	// text: '添加药盒',
	// action: 'add'
	// },'-',{
	// xtype: 'button',
	// text: '删除药盒',
	// action: 'del'
	// }],
	initComponent : function() {
		this.items = [ {
			 xtype: 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 40,
				msgTaret : 'side',
				labelAlign : 'left',
				margin : '2 15 2 15',
				width : 200
			},
			bodyPadding : 5,
			frame : true,
			layout : {
				type : 'table',
				columns : 3
			},
			items : [ {
				xtype: 'displayfield',
				name : 'emp_name',
		        fieldLabel: '申请人名称',
			}, {
				xtype: 'displayfield',
				name : 'city',
		        fieldLabel: '订房城市',
			}, {
				xtype: 'displayfield',
				name : 'destination',
		        fieldLabel: '目标地点',
			}, {
				xtype: 'displayfield',
				name : 'arrival_date',
		        fieldLabel: '入住日期',
			}, {
				xtype: 'displayfield',
				name : 'leave_date',
		        fieldLabel: '离店日期',
			}, {
				xtype: 'displayfield',
				name : 'live_days',
		        fieldLabel: '入住天数',
			}, {
				xtype: 'displayfield',
				name : 'arrival_time',
		        fieldLabel: '到店时间',
			}, {
				xtype: 'displayfield',
				name : 'live_persons',
		        fieldLabel: '入住人数',
			}, {
				xtype: 'displayfield',
				name : 'receive_phone',
		        fieldLabel: '联系电话',
			}, {
				xtype: 'displayfield',
				name : 'private_price',
		        fieldLabel: '自定价格',
			}, {
				xtype: 'displayfield',
				name : 'remark',
		        fieldLabel: '备注',
			}, {
				xtype: 'displayfield',
				name : 'occ_time',
		        fieldLabel: '申请发生时间',
		        format : 'Y-m-d H:i:s'
			},{
				xtype : 'hidden',
				name : 'id'
			}, {
				xtype : 'hidden',
				name : 'emp_code'
//			}, {
//				xtype : 'textfield',
//				name : 'order_no',
//				fieldLabel : '订单编号',
//				readOnly : true
//			}, {
//				xtype : 'textfield',
//				name : 'voucher_no',
//				fieldLabel : ' 入库单编号',
//				readOnly : true
//			}, {
//				xtype : 'datetimefield',
//				name : 'voucher_date',
//				fieldLabel : '入库日期',
//				format : 'Y-m-d H:i:s'
//			}, {
//				xtype : 'textfield',
//				name : 'voucher_desc',
//				maxLength : 70,
//				maxLengthText : '机器备注长度不能超过70位',
//				fieldLabel : '备注'
//			}, {
//				xtype : 'combo',
//				fieldLabel : '医院',
//				name : 'hosp_code',
//				readOnly : true,
//				store : Ext.create('XYDYOA.store.AgencyAllData'),
//				displayField : 'name',
//				valueField : 'code',
//				queryMode : 'local',
//				allowBlank : true
//			// xtype: 'selector',
//					// fieldLabel: '医院',
//					// name: 'hosp_code',
//					// store: Ext.create('XYDYOA.store.AgencyAllData'),
//					// hiddenName : 'code',
//					// value: '',
//					// labelWidth : 65,
//					// width : 230
//					}, {
//						xtype : 'hidden',
//						name : 'asm_id'
//					}, {
//						xtype : 'hidden',
//						name : 'cas_code'
//					}, {
//						xtype : 'hidden',
//						name : 'acct_type'
//					}, {
//						xtype : 'hidden',
//						name : 'confirm_flag'
//					}, {
//						xtype : 'hidden',
//						name : 'store_type'
					} ]
		} ]
		this.callParent(arguments);
	}
})