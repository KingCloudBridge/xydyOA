Ext.define('XYDYOA.view.cassette.EditYhCassetteVoucherDetailOut', {
	extend : 'Ext.window.Window',
	alias : 'widget.edityhcassettevoucherdetailout',
	title : '<span class="commoncss">添加自由药盒</span>',
	layout : 'fit',
	width : 800,
	height : 500,
	closeAction : 'hide',
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	voucherId : '',
	tbar: [{
		xtype: 'textfield',
		fieldLabel : '羽根',
		name : 'vane',
		value : ''
	},{
		xtype: 'displayfield',
		fieldLabel : '出库类型',
		name : 'store_type'
	},{
		xtype: 'displayfield',
		fieldLabel : '药盒种类',
		name : 'cas_code'
	},{
		xtype: 'button',
		text : '查询',
		action : 'query'
	},{
		xtype: 'button',
		text : '重置',
		action : 'reset'
	}],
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
				xtype : 'grid',
				store: 'YhCassetteVoucherDetailFree',
				region : 'center',
				height : 400,
//	            selType : "checkboxmodel",
//	            multiSelect : "true",
//	            selModel: { selType:'checkboxmodel' },
				selType : "checkboxmodel",
				selModel : {
					injectCheckbox : 0,// 在第几列
					mode : "MULTI", // "SINGLE"/"SIMPLE"/"MULTI"
					checkOnly : false// 只能通过checkbox选择
				},
				bbar : [{ 
					xtype: 'pagingtoolbar',
					store:'YhCassetteVoucherDetailFree', 
					displayInfo: true 
					}],		
	            plugins : [
					Ext.create('Ext.grid.plugin.CellEditing',{
						clicksToEdit : 1, // 设置单击单元格编辑
						autoCancel : false,
					})
				],
				columns : [{
					xtype : 'gridcolumn',
					dataIndex : 'cas_id',
					header : 'CAS ID',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					dataIndex : 'cas_qty',
					header : '药盒数量',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					dataIndex : 'drug_goodsname',
					header : '商用名',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					dataIndex : 'drug_name',
					header : '通用名',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					dataIndex : 'drug_spec',
					header : '规格',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					header : "厂家",
					dataIndex : 'manufacture',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					header : "高低杯",
					dataIndex : 'cup',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					header : "羽根",
					dataIndex : 'vane',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					header : "杯号",
					dataIndex : 'slidingholder',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					header : "下出口",
					dataIndex : 'tip',
					sortable : true,
					flex : 1
				},{
					xtype : 'gridcolumn',
					header : "挡片",
					dataIndex : 'partition_plate',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					header : "十转电机",
					dataIndex : 'rpm',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					header : "备注",
					dataIndex : 'asm_remark',
					sortable : true,
					flex : 1
				}]
			}]
			
		}]
		this.buttons = [
		                {
		                    text: '保存',
		                    action: 'save'
		                },
		                {
		                    text: '取消',
		                    scope: this,
		                    handler: this.close
		                }
		            ];
		this.callParent(arguments);
	}
});