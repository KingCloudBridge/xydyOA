/**
 * 药盒入库视图
 * 
 * @author Bridge 2015-12-22
 */
Ext.define('XYDYOA.view.cassette.YhCassetteVoucherInList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.yhcassettevoucherinlist',
	region : 'north',
	columnLines : true,
	frame : true,
	layout : 'border',
	split: true,//可调节大小
	height : 245,
	store : 'YhCassetteVoucherIn',
	tbar: [{
		xtype : 'buttongroup',
				columns : 10,
				floatable : true,
				defaults : {
					scale : 'small',
					labelAlign : 'right',
					width : 100
				},
		items : [{
			xtype: 'button',
			text: '刷新',
			iconCls: 'refresh',
			action: 'refresh'
		},{
			xtype: 'button',
			text: '新建入库单',
			iconCls: 'add',
			action: 'add'
		},{
			xtype: 'button',
			text: '修改入库单',
			iconCls: 'edit',
			action: 'update'
		},{
			xtype: 'button',
			text: '删除入库单',
			iconCls: 'delete1',
			action: 'del'
		},{
			xtype: 'button',
			text: '审核入库单',
			iconCls : 'key',
			action: 'confirm'
		},{
			xtype: 'button',
			text: '打印药盒入库单',
			action: 'print'
		},{
			xtype: 'button',
			text: ''
		},{
			xtype: 'button',
			text: ''
		},{
			xtype: 'button',
			text: ''
		},{
			xtype: 'button',
			text: ''
		},{
			xtype : 'combo',
			fieldLabel : '入库类型',
			name : 'acct_type',
			editable : false,
			store: Ext.create('XYDYOA.store.YhCasVoucherInData'),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			allowBlank : true,
			value : '10',
			colspan : 2,
			labelWidth : 65,
			width : 230
		},{
			xtype : 'selector',
			name : 'hosp_code',
			fieldLabel : '医院',
			hiddenName : 'hosp_code',
			store : Ext.create('XYDYOA.store.AgencyData'),
			blankText: '医院名不能为空',
			labelWidth : 35,
			width : 180
		},{
			xtype: 'datetimefield',
			name: 'voucher_bdate',
			fieldLabel: '开始日期',
			format: 'Y-m-d H:i:s',
			colspan : 2,
			labelWidth : 65,
			width : 230,
			value :new Date(new Date()-1000*60*60*24*7)
		},{
			xtype: 'datetimefield',
			name: 'voucher_edate',
			fieldLabel: '截止日期',
			format: 'Y-m-d H:i:s',
			labelWidth : 65,
			width : 230,
			value : new Date()
		},{
			xtype : 'combo',
			fieldLabel : '库存类型',
			name : 'store_type',
			editable : false,
			store : new Ext.data.SimpleStore({
						fields : ['code','name'],
						data : [ [ '1', '成品' ],['2','返回品'],['3','二次库'] ] 
						}),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			allowBlank : true,
//			colspan : 2,
			labelWidth : 65,
			width : 125,
			value : '1'
			},{
			xtype : 'combo',
			fieldLabel : '入库单状态',
			name : 'confirm_flag',
			editable : false,
			store : new Ext.data.SimpleStore({
						fields : ['code','name'],
						data : [ [ '0', '未审核' ], [ '1', '已审核' ],['','全部'] ]
						}),
			displayField : 'name',
			valueField : 'code',
			queryMode : 'local',
			allowBlank : true,
//			colspan : 2,
			labelWidth : 65,
			width : 125,
			value : ''
			},{
			xtype: 'button',
			text: '查询',
			iconCls : 'query',
			action: 'query',
		},{
			xtype: 'button',
			text: '重置',
			iconCls : 'reset',
			action: 'reset'
		}]
}],
	selType:'checkboxmodel' , 
	bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'YhCassetteVoucherIn', 
			displayInfo: true 
			}],		
		selModel: { 
			injectCheckbox : 0,// 在第几列
			mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
			checkOnly : false// 只能通过checkbox选择
		},
		initComponent: function() {
        this.columns = [{
			header : "入库id",
			dataIndex : 'voucher_id',
			align : 'left',
			flex : 1,
			hidden : true
        },{
			header : "入库编号",
			dataIndex : 'voucher_no',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}			
        },{
			header : "入库日期",
			dataIndex : 'voucher_date',
			align : 'left',
			flex : 1,
			xtype : 'datecolumn',
			format : 'Y-m-d H:i:s',
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header : "药盒code",
			dataIndex : 'cas_code',
			align : 'left',
			flex : 1,
			hidden : true
		},{
			header : "药盒类型",
			dataIndex : 'cassette_name',
			align : 'left',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case "蓝色药盒":
					return "<span style='color:blue;font-size:12px;'>蓝色药盒</sapn>";
				case "棕色药盒":
					return "<span style='color:brown;font-size:12px;'>棕色药盒</sapn>";
				}
			}
		}, {
			header : "入库类型code",
			dataIndex : 'acct_type',
			align : 'left',
			flex : 1,
			hidden : true
		},{
			header : "入库类型",
			dataIndex : 'acct_type_name',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		},{
			header : "医院code",
			dataIndex : 'hosp_code',
			align : 'left',
			flex : 1,
			hidden : true
		},{
			header : "医院",
			dataIndex : 'agency_name',
			align : 'left',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case null:
					return "<span style=font-size:12px;>无</span>";
				default:
					return "<span style=font-size:12px;>" + value + "</span>";
				}}
		},{
			header : "装配单",
			dataIndex : 'asm_id',
			align : 'left',
			flex : 1,
			hidden : true
		},{
			header : "装配单号",
			dataIndex : 'asm_no',
			align : 'left',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case null:
					return "<span style=font-size:12px;>无</span>";
				default:
					return "<span style=font-size:12px;>" + value + "</span>";
			}}
		},{
			header : "药盒其它业务单据号",
			dataIndex : 'order_no',
			align : 'left',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case null:
					return "<span style=font-size:12px;>无</span>";
				default:
					return "<span style=font-size:12px;>" + value + "</span>";
			}}
		}, {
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
        }, {
			header : "备注",
			dataIndex : 'voucher_desc',
			align : 'left',
			flex : 1,
			renderer:function(value){
        	if (value != null)
        		return "<span style=font-size:12px;>" + value + "</span>";
        	}
		}, {
			header : "审核状态",
			dataIndex : 'confirm_flag',
			align : 'left',
			flex : 1,
			renderer : function(value) {
				switch (value) {
				case '0':
					return "<span style='color:red;font-weight:bold;font-size:12px;'>未审核</sapn>";
				case '1':
					return "<span style='color:green;font-weight:bold;font-size:12px;'>已审核</sapn>";
				default:
					return "<span style='color:red;font-weight:bold;font-size:12px;'>异常值</sapn>";
			}}
		}];
        this.callParent(arguments);
    }
});

