/**
 * 编辑药盒发货单药盒明细视图
 * @author Pumbaa
 * @2015年12月25日14:05:33
 */
Ext.define('XYDYOA.view.cassette.YhCassetteVoucherOutDetailListWin', {
	extend : 'Ext.window.Window',
	alias : 'widget.yhcassettevoucheroutdetaillistwin',
	title : '<span class="commoncss">添加药盒</span>',
	layout : 'fit',
	width : 800,
	height : 400,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	tbar: [{
		xtype: 'button',
		text : '确认添加',
		action : 'savecas'
	},{
		xtype: 'button',
		text : '关闭',
		action : 'closecaswin'
	}],
	initComponent : function() {
		this.items = [{
			xtype : 'grid',
			store: 'YhCassetteVoucherDetailOut',
			region : 'center',
			selType : "checkboxmodel",
			selModel : {
				injectCheckbox : 0,// 在第几列
				mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
				checkOnly : false// 只能通过checkbox选择
			},
            tbar: [{
            	xtype : 'label',
            	text : ''
            }, {
            	xtype: 'combobox',
		        fieldLabel: '',
		        name: 'voucherid',
		        queryMode: 'local',
		        store : 'CboVoucherIdListByAgencyId',
		        displayField: 'name',
		        valueField: 'code',
		        editable : false
        	}],
			columns : [ {
				xtype : 'gridcolumn',
				dataIndex : 'item_id',
				header : '项目ID',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'cas_id',
				header : '药盒ID',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'cas_code_ref',
				header : '药盒颜色',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'vane',
				header : '羽根',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'drug_code_ref',
				header : '药品',
				sortable : true,
				flex : 1
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'drug_manufacture_ref',
				header : '厂家',
				sortable : true,
				flex : 2.5
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'cas_qty',
				header : '数量',
				sortable : true,
				flex : 0.5
			}, {
				xtype : 'gridcolumn',
				dataIndex : 'agency_code_ref',
				header : '医院',
				sortable : true,
				flex : 2.5
			}]
		}]

		this.callParent(arguments);
	}
});