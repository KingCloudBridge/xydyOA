/**
 * 药盒定制初步订单信息审批视图
 * 
 * @author Bridge
 * @2015-11-27 14:23:44
 */
Ext.define('XYDYOA.view.approve.CassetteOrderDetailView', {
	extend : 'Ext.window.Window',
	alias : 'widget.cassetteorderdetailview',
	title : '<span class="commoncss">药盒定制初步订单</span>',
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
				name : 'task_item_id'
			},{
				xtype : 'hiddenfield',
				name : 'req_id'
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
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	}
});
