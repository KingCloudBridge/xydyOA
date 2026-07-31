Ext.define('XYDYOA.view.part.EditYhPartInventoryQueryVoucherDetail',{
	extend: 'Ext.window.Window',
	alias: 'widget.edityhpartinventoryqueryvoucherdetail',
	title: '<span class="commoncss">零件出入库明细</span>',
	layout: 'fit',
	width: 800,
	closeAction: 'hide',
	resizable: false,
	shadow: true,
	modal: true,
	border: true,
	maximzable: false,
	closable: true,
	saveOrUpdate:'',
	initComponent: function() {
		this.items = [{
			xtype: 'form',
			fieldDefaults: {
				labelSeparator: ':',
				lableWidth:40,
				labelAlign: 'left',
				msgTarget: 'side',
				width: 300
			},
			bodyPadding: 5,
			frame: true,
			items:[
			{
				hidden: false,
				xtype : 'grid',
				store: 'YhPartInventoryQueryVoucherDetail',
				region : 'east',
	            selType : "checkboxmodel",
	            height: 200,
	            selModel: { selType:'checkboxmodel' },
				columns : [ {
					xtype : 'gridcolumn',
					dataIndex : 'item_id',
					header : '序号',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'part_name',
					header : '零件类型名称',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'part_spec',
					header : '零件规格',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'part_qty',
					header : '数量',
					sortable : true,
					flex : 1
				}, {
					xtype : 'gridcolumn',
					dataIndex : 'part_desc',
					header : '备注',
					sortable : true,
					flex : 1
				}]
			
			}]
		}],
		this.buttons = [
            {
                text: '关闭',
                scope: this,
                handler: this.close
            }
      	];
            this.callParent(arguments);
	}
})