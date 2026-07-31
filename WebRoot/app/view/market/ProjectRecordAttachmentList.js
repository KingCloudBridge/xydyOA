/**
 * 项目进度明细附件视图
 * @author Pumbaa
 * @2015-6-17 14:36:35
 */
Ext.define('XYDYOA.view.market.ProjectRecordAttachmentList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.projectrecordattachmentlist',
	region : 'north',
	title : '项目进度明细附件列表',
	height : '50%',
	columnLines : true,
	frame : true,
	store : 'ProjectRecordAttachment',
	tbar: [{
		xtype: 'button', 
		text: '刷新列表',
		action: 'refreshProjectRecordAttachment'
	  },{
		xtype: 'button', 
		text: '添加附件',
		action: 'addProjectRecordAttachment'
	  },{
		xtype: 'button', 
		text: '删除附件',
		action: 'delProjectRecordAttachment'
		  }],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
			header : "编号",
			dataIndex : 'attach_id',
			align : 'center',
			flex : 0.5
        }, {
			header : "标题",
			dataIndex : 'attach_title',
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
			flex : 1
//		}, {
//			header : "附件大小",
//			dataIndex : 'file_size',
//			align : 'center',
//			flex : 1
		}];
        this.callParent(arguments);
	}
});
