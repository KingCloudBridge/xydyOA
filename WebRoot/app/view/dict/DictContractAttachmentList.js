/**
 * 合同附件列表视图
 * @author Pumbaa
 * 2015-6-2 10:56:26
 */
Ext.define('XYDYOA.view.dict.DictContractAttachmentList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.dictcontractattachmentlist',
    region : 'east',
	title : '合同附件列表',
	width : '40%',
	columnLines : true,
	height : 380,
	frame : true,
	collapsible : true,
	store : 'DictContractAttachment',
	tbar: [{
		xtype: 'button', 
		text: '刷新列表',
		action: 'refreshAttachment'
	  },{
		xtype: 'button', 
		text: '添加附件',
		action: 'addContractAttachment'
	  },{
		xtype: 'button', 
		text: '删除附件',
		action: 'delContractAttachment'
	  }],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
			header : "编号",
			dataIndex : 'item_id',
			align : 'center',
			flex : 0.5
        }, {
			header : "标题",
			dataIndex : 'contract_title',
			align : 'center',
			flex : 1
//		}, {
//			header : "附件名称",
//			dataIndex : 'file_name',
//			align : 'center',
//			flex : 1
		}, {
			header : "附件类型",
			dataIndex : 'file_type',
			align : 'center',
			flex : 1,
			renderer : function(value) {
				if (value == 'jpg'||value == 'png'||value == 'bmp'||value == 'gif')
					return '<span style="color:green;">图像</span>';
				else if(value == 'docx'||value == 'doc'||value == 'pdf')
					return '<span style="color:red;">文档</span>';
				else
					return value;
			}
//		}, {
//			header : "附件大小",
//			dataIndex : 'file_size',
//			align : 'center',
//			flex : 1
		}, {
			header : "创建时间",
			dataIndex : 'create_time',
			align : 'center',
			flex : 2,
			xtype : 'datecolumn',
			format : 'Y/m/d H:i:s'
		}, {
			header : "创建者",
			dataIndex : 'create_emp_name',
			align : 'center',
			flex : 1
		}];
        this.callParent(arguments);
	}
});
