/**
 * 药盒发货单视图
 * @author Pumbaa
 * @2015年12月23日13:49:00
 */
Ext.define('XYDYOA.view.cassette.YhCassetteShipInfoList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.yhcassetteshipinfolist',
	region : 'north',
	height : 260,
	columnLines : true,
	split : true,
	frame : true,
	store : 'YhCassetteShipInfo',
	plugins : [
				Ext.create('Ext.grid.plugin.CellEditing',{
					clicksToEdit :2, // 设置单击单元格编辑
					autoCancel : false,
				})
	],
	tbar: [{
		xtype : 'panel',
		frame : true,
		layout : {
			type : 'table',
			columns : 1
		},
		items : [{
			xtype : 'panel',
			frame : true,
			defaults : {
				width : 100,
				margin : 5
			},
			items : [
			{
				xtype : 'button',
				text : '刷新页面',
				action : 'refresh'
			}, {
				xtype : 'button',
				text : '新建发货单',
				action : 'add'
			}, {
				xtype : 'button',
				text : '修改发货单',
				action : 'update'
			}, {
				xtype : 'button',
				text : '删除发货单',
				action : 'deletee'
			}, {
				xtype : 'button',
				text : '审核发货单',
				action : 'confirm'
			}, {
				xtype : 'button',
				text : '打印发货单',
				action : 'print'
			}, {
				xtype : 'button',
				text : '导出发货单',
				action : 'export'
			}]
		},{
			xtype : 'form',
			frame : true,
			name : 'searchform',
			fieldDefaults : {
				labelSeparator : ':',
				labelAlign : 'right',
				labelWidth : 60,
				width : 160,
				margin : 5
			},
			layout : {
				type : 'table',
				columns : 6
			},
			items : [ {
				xtype : 'selector',
				name : 'hosp_code_ref',
				fieldLabel : '医院',
				hiddenName : 'hosp_code',
				store : Ext.create('XYDYOA.store.AgencyData'),
				width : 200
			},{
				xtype : 'datefield',
				name : 'ship_date_begin',
				fieldLabel : '开始日期',
				format : 'Y-m-d',
				editable:false
			},{
				xtype : 'datefield',
				name : 'ship_date_end',
				fieldLabel : '截止日期',
				format : 'Y-m-d',
				editable:false
			},{
				xtype: "combo",
			    fieldLabel: "审核状态",
			    name:'confirm_flag',
			    displayField: 'name',
                valueField: 'value',
                value : '',
                typeAhead:false,
                editable:false,
			    store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'name'],
                    data: [
                        {"value":"0","name":"未审核"},
                        {"value":"1","name":"已审核"}
                	]
                })
			},{
				xtype : 'button',
				width:60,
				text : '查询',
				action : 'search'
			},{
				xtype:'button',
				width:60,
				text:'重置',
				action:'reset'
			}]
		}]
	}],
	selType:'checkboxmodel' , 
	bbar : [{
	    xtype: 'pagingtoolbar',
	    store: 'YhCassetteShipInfo',
	    displayInfo: true
    }],
	selModel: { 
		injectCheckbox : 0,// 在第几列
		mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
		checkOnly : false// 只能通过checkbox选择
	},
    initComponent: function() {
        this.columns = [{
        	header : "发货编号",
			dataIndex : 'ship_no',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
        }, {
			header : "医院",
			dataIndex : 'hosp_code_ref',
			align : 'left',
			flex : 2.5,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "发货日期",
			dataIndex : 'ship_date',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "发货单号",
			dataIndex : 'track_no',
			align : 'center',
			flex : 2,
			editable:true,
			editor : {
				xtype:'textfield'
			},
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "订单编号",
			dataIndex : 'order_no',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "订单类型",
			dataIndex : 'order_type',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case '0':
					return '<span style = "color : #C00000; font-weight : bold;">首批订单</sapn>';
				case '1':
					return '增订订单';
				default:
					return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
				}
			}
		}, 
//		{
//			header : "是否OEM",
//			dataIndex : 'whether_oem',
//			align : 'center',
//			flex : 0.7,
//			renderer : function(value) {
//				switch (value) {
//				case '0':
//					return '否';
//				case '1':
//					return '<span style = "color : #FF8000; font-weight : bold;font-size:12px;">是</sapn>';
//				default:
//					return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
//				}
//			}
//		}
		{
			header : "付费药盒",
			dataIndex : 'whether_pay',
			align : 'center',
			flex : 0.4,
			renderer : function(value) {
				switch (value) {
				case "1":
					return "<span style='font-size:12px;color:#FF8000;font-weight:bold;color:red'>是</sapn>";
				case "0":
					return "否 ";
				}
			}
        }
		, {
			header : "备注",
			dataIndex : 'remark',
			align : 'center',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "审核状态",
			dataIndex : 'confirm_flag',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case '0':
					return '<span style = "color : #0000C0; font-weight : bold;font-size:12px;">未审核</sapn>';
				case '1':
					return '<span style = "color : #00C000; font-weight : bold;font-size:12px;">已审核</sapn>';
				default:
					return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
				}
			}
		}];
        this.callParent(arguments);
    }
});
