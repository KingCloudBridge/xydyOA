/**
 * 编辑药盒发货单视图
 * @author Pumbaa
 * @2015年12月23日14:21:28
 */
Ext.define('XYDYOA.view.cassette.EditYhCassetteShipInfo', {
	extend : 'Ext.window.Window',
	alias : 'widget.edityhcassetteshipinfo',
	title : '<span class="commoncss">新建药盒发货单</span>',
	layout : 'fit',
	width : 1000,
	height : 500,
	closeAction : 'hide',
	resizable : true,
	shadow : true,
	modal : true,
	border : true,
	maximizable : true,
	closable : true,
	saveOrUpdate : '0',
	initComponent : function() {
		this.items = [ {
			xtype : 'grid',
			store: 'YhCassetteOrderSummaryToShipInfo',
			region : 'center',
            selType : "checkboxmodel",
//            selModel: { selType:'checkboxmodel' },
    		selModel: { 
    			injectCheckbox : 0,// 在第几列
    			mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
    			checkOnly : false// 只能通过checkbox选择
    		},
            tbar : [{
            	xtype : 'form',
    			bodyPadding : 5,
//    			width : 980,
    			maxHeight : 400,
    			autoScroll : true,
    			frame : true,
    			layout: {
			        type: 'table',
			        columns: 3
    			},
    			fieldDefaults : {
    				labelSeparator : ':',
    				labelWidth : 80,
    				labelAlign : 'right',
    				msgTarget : 'side',
    				width : 240
    			},
    			items : [ {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red">*</font>编号',
    		        name: 'ship_no',
//    		        allowBlank: false,
    		        readOnly : true,
    		        fieldStyle : {background : '#DFE9F6'}
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red" >*</font>医院',
    		        name: 'hosp_code_ref',
//    		        allowBlank: false,
    		        readOnly : true,
    		        fieldStyle : {background : '#DFE9F6'}
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red">*</font>订单编号',
    		        name: 'order_no',
//    		        allowBlank: false,
    		        readOnly : true,
    		        fieldStyle : {background : '#DFE9F6'}
    			}, {
    				xtype : 'datefield',
    				name : 'order_date',
    				fieldLabel : '<font color = "red">*</font>订单日期',
//    				allowBlank : false,
    				blankText : '不能为空！',
    				editable : false,
    				format : 'Y-m-d'
    			}, {
    				xtype : 'datefield',
    				name : 'ship_date',
    				fieldLabel : '<font color = "red">*</font>发货日期',
    				allowBlank : false,
    				blankText : '不能为空！',
    				editable : false,
    				format : 'Y-m-d',
    				value : new Date()
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red">*</font>送货单号',
    		        name: 'track_no',
//    		        allowBlank: false,
    				blankText: '送货单号不能为空'
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '备注',
    		        name: 'remark'	
    			}, {
    				xtype : 'hiddenfield',
    				name : 'ship_id',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'hosp_code',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'ship_emp',
    				value : Ext.util.Cookies.get('empSn')
    			}, {
    				xtype : 'hiddenfield',
    				name : 'confirm_flag',
    				value : '0'
    			}, {
    				xtype : 'hiddenfield',
    				name : 'confirm_emp',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'confirm_date',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'machine_type',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'machine_qty',
    				value : ''
    			}]
            }],
			columns : [ {
				header : '预计发货日期',
				dataIndex : 'plan_ship_date',
				flex : 1.2
			}, {
				header : '订单编号',
				dataIndex : 'order_no',
				flex : 1.2
			}, {
				header : '订单日期',
				dataIndex : 'order_date',
				flex : 1.2
			}, {
				header : '医院',
				dataIndex : 'hosp_code_ref',
				flex : 3
			}, {
				header : '工程师',
				dataIndex : 'order_emp_ref',
				flex : 1
			}, {
				header : '药盒总数',
				dataIndex : 'summ',
				align : 'center',
				flex : 0.5
			}, {
				header : '已发货数量',
				dataIndex : 'shipped',
				align : 'center',
				flex : 0.5
			}, {
				header : '未发货数量',
				dataIndex : 'unshipped',
				align : 'center',
				flex : 0.5
			}, {
				header : '不能制作数量',
				dataIndex : 'unable',
				align : 'center',
				flex : 0.5
			}, {
				header : '药盒颜色',
				dataIndex : 'cas_code_ref',
				flex : 1,
				renderer : function(value) {
					switch (value) {
					case '蓝色':
						return '<span style = "color : #0000C0; font-weight : bold;">' + value + '</sapn>';
					default:
						return value;
					}
				}
			}]
		} ],
		this.buttons = [ {
			text : '保存',
			action : 'save'
		}, {
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});