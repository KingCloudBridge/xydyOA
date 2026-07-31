/**
 * 药盒定制初步订单信息列表
 * 
 * @author Bridge
 * @2015-11-17 14:23:44
 */
Ext.define('XYDYOA.view.approve.CasettleOrderDetailList', {
	extend : 'Ext.window.Window',
	alias : 'widget.casettleorderdetaillist',
	title : '<span class="commoncss">药盒初步订制订单</span>',
	layout : 'fit',
	width : 600,
	height : 600,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	reqId : '',
	initComponent : function() {
		this.items = [{
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				lableWidth : 80,
				msgTaret : 'side',
				width : 300
			},
			bodyPadding : 5,
			frame : true,
			items : [{
				xtype : 'hiddenfield',
				name : 'prj_code'
			},{
				xtype : 'hiddenfield',
				name : 'contract_code'
			},{
				xtype : 'hiddenfield',
				name : 'task_item_id'
			},{
				xtype : 'hiddenfield',
				name : 'req_id'
			},{
				xtype : 'hiddenfield',
				name : 'hosp_code'
			},{
				xtype: 'textfield',
		        fieldLabel: '医院名称',
		        name: 'hosp_name',
		        disabled : false
			},{
				xtype : 'datetimefield',
				fieldLabel : '请求日期',
				name : 'order_date',
				format : 'Y-m-d H:i:s',
				value : new Date()
			},{
				xtype : 'hiddenfield',
				name : 'order_emp',
				value : Ext.util.Cookies.get('empSn')
			},{
				xtype : 'hiddenfield',
				name : 'confirm_flag',
				value : '0'
			},{
				xtype : 'combo',
				fieldLabel : '机器种类',
				name : 'machine_type',
				editable : false,
				store : Ext.create('XYDYOA.store.DictCAtfType'),
				displayField : 'name',
				queryMode : 'local',
				allowBlank : true,
				value : ''
			},{
				xtype : 'textfield',
				name : 'machine_qty',
				fieldLabel: '机器数量'
			},{
				xtype: 'filefield',
				name: 'excel',
				action: 'put',
				fieldLabel: '导入药盒申请订单',
				emptyText: '.xlsx',
				buttonText: '浏览'
			},{
				xtype : 'grid',
				store: 'CasettleOrderDetailList',
				region : 'center',
	            features: [{
	                ftype: 'summary'
	            }],
				bbar : [ {
					xtype : 'pagingtoolbar',
					store: 'CasettleOrderDetailList',
					displayInfo : true
				} ],
				columns : [ {
					xtype : 'gridcolumn',
					dataIndex : 'req_id',
					header : 'req_id',
					sortable : true,
					flex : 1,
					hidden : true
				},{
					xtype : 'gridcolumn',
					dataIndex : 'item_id',
					header : '选项序号',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'drug_name',
					header : '药品名称',
					sortable : true,
					flex : 2
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'manuf_name',
					header : '厂家名称',
					sortable : true,
					flex : 2
				},{
					xtype : 'gridcolumn',
					dataIndex : 'case_qty',
					header : '药品数量',
					sortable : true,
					flex : 1
				}]
			}]
		}], this.buttons = [{
			text : '提交',
			action : 'save'
		},{
			text : '取消',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});
