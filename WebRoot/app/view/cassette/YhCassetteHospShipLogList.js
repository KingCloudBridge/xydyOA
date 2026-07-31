/**
 * 医院发货汇总视图
 * @author Pumbaa
 * @2016年3月7日10:58:12
 */
Ext.define('XYDYOA.view.cassette.YhCassetteHospShipLogList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.yhcassettehospshiploglist',
	region : 'center',
	columnLines : true,
	frame : true,
	store : 'YhCassetteHospShipLogList',
	tbar: [{
		xtype : 'form',
		frame : true,
		name : 'searchform',
		fieldDefaults : {
			labelSeparator : ':',
			labelAlign : 'right',
			labelWidth : 60,
//				margin : 10
		},
		layout : {
			type : 'table',
			columns : 7,
			
		},
		items : [{
			xtype: "textfield",
		    fieldLabel: "羽根",
		    name:'vane',
            value : '',
            labelWidth : 40,
            width : 100
		},{
			xtype: "textfield",
		    fieldLabel: "药品通用名",
		    name:'drug_name',
            value : '',
            labelWidth : 70,
            width : 140
		},{
			xtype : 'selector',
			name : 'hosp_code_ref',
			fieldLabel : '医院',
			hiddenName : 'hosp_code',
			store : Ext.create('XYDYOA.store.AgencyData'),
			width : 140
		},{
			xtype : 'datefield',
			name : 'ship_date_begin',
			fieldLabel : '开始日期',
			format : 'Y-m-d',
			editable:false,
			width : 160
		},{
			xtype : 'datefield',
			name : 'ship_date_end',
			fieldLabel : '截止日期',
			format : 'Y-m-d',
			editable:false,
			width : 160
		},{
			xtype: "combo",
		    fieldLabel: "订单类型",
		    name:'order_type',
		    displayField: 'name',
            valueField: 'value',
            value : '',
            width : 145,
            typeAhead:false,
            editable:false,
		    store: Ext.create('Ext.data.Store', {
                fields: ['value', 'name'],
                data: [
                    {"value":"","name":"全部类型"},
                    {"value":"0","name":"首批"},
                    {"value":"1","name":"增订"}
            	]
            })
		},{
			xtype: "combo",
		    fieldLabel: "药盒颜色",
		    name:'cas_code',
		    displayField: 'name',
            valueField: 'value',
            value : '',
            width : 145,
            typeAhead:false,
            editable:false,
		    store: Ext.create('Ext.data.Store', {
                fields: ['value', 'name'],
                data: [
                    {"value":"","name":"全部颜色"},
                    {"value":"L","name":"蓝色"},
                    {"value":"Z","name":"棕色"}
            	]
            })
		},{
			xtype: "textfield",
		    fieldLabel: "药盒ID",
		    name:'cas_id',
            value : '',
            width : 140
		},{
			xtype: "combo",
		    fieldLabel: "销售方式",
		    name:'whether_pay',
		    displayField: 'name',
            valueField: 'value',
            value : '',
            width : 145,
            typeAhead:false,
            editable:false,
		    store: Ext.create('Ext.data.Store', {
                fields: ['value', 'name'],
                data: [
                    {"value":"","name":"全部类型"},
                    {"value":"0","name":"免费"},
                    {"value":"1","name":"付费"}
            	]
            })
		},{
			xtype: "combo",
		    fieldLabel: "仓库",
		    name:'store_type',
		    displayField: 'name',
            valueField: 'value',
            value : '',
            width : 145,
            typeAhead:false,
            editable:false,
		    store: Ext.create('Ext.data.Store', {
                fields: ['value', 'name'],
                data: [
                    {"value":"","name":"全部"},  
                    {"value":"1","name":"新品库"},
                    {"value":"2","name":"成品库"},
                    {"value":"3","name":"二次库"}
            	]
            })
		},{
			xtype : 'button',
			width : 70,
			text : '查询',
			action : 'search',
			margin:'0 0 0 10px'
		},{
			xtype:'button',
			width : 70,
			text:'重置',
			action:'reset',
			margin:'0 0 0 -50px'
		}, {
			xtype : 'button',
			text : '导出Excel',
			action : 'exportt',
			margin:'0 0 0 -100px'
		}]
	}],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	    xtype: 'pagingtoolbar',
	    store: 'YhCassetteHospShipLogList',
	    displayInfo: true
    }],
    initComponent: function() {
        this.columns = [{
        	header : "发货日期",
			dataIndex : 'ship_date',
			align : 'center',
			flex : 1.5
		}, {
			header : "医院",
			dataIndex : 'hosp_code_ref',
			align : 'left',
			flex : 2.5
		}, {
			header : "订单编号",
			dataIndex : 'order_no',
			align : 'center',
			flex : 1.7
		}, {
			header : "订单类型",
			dataIndex : 'order_type',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case '0':
					return '首批';
				case '1':
					return '增订';
				default:
					return '<span style = "color : #808080; font-weight : bold;">异常值</sapn>';
				}
			}
		}, {
			header : "药盒颜色",
			dataIndex : 'cas_code_ref',
			align : 'center',
			flex : 1,
		}, {
			header : "药盒ID",
			dataIndex : 'cas_id',
			align : 'center',
			flex : 1.5
		}, {
			header : "数量",
			dataIndex : 'cas_qty',
			align : 'center',
			flex : 0.5
		}, {
			header : "药品通用名",
			dataIndex : 'drug_code_ref_name',
			align : 'left',
			flex : 2
		}, {
			header : "药品规格",
			dataIndex : 'drug_code_ref_spec',
			align : 'center',
			flex : 1
		}, {
			header : "药品厂家",
			dataIndex : 'drug_code_ref_manufacture',
			align : 'left',
			flex : 2
		},{
			header : "付费药盒",
			dataIndex : 'pay_type',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case "1":
					return "<span style='font-size:12px;color:#FF8000;font-weight:bold;color:red'>是</sapn>";
				case "0":
					return "否 ";
				}
			}
        },{
        	header : "高低杯",
			dataIndex : 'cup',
			align : 'center',
			flex : 1
		},{
        	header : "羽根",
			dataIndex : 'vane',
			align : 'center',
			flex : 1
		},{
        	header : "杯号",
			dataIndex : 'slidingholder',
			align : 'center',
			flex : 1
		},{
        	header : "下出口",
			dataIndex : 'tip',
			align : 'center',
			flex : 1
		},{
        	header : "挡片",
			dataIndex : 'partition_plate',
			align : 'center',
			flex : 1
		},{
        	header : "十转电机",
			dataIndex : 'rpm',
			align : 'center',
			flex : 1
		},{
        	header : "备注",
			dataIndex : 'cas_remark',
			align : 'left',
			flex : 1
		}];
        this.callParent(arguments);
    }
});
