/**
 * 项目运行跟踪管理列表视图
 * 
 * @author Bridge 2015-9-29
 */
Ext
		.define(
				'XYDYOA.view.approve.ProjectTrackManageList',
				{
					extend : 'Ext.grid.Panel',
					alias : 'widget.projecttrackmanagelist',
					region : 'center',
					columnLines : true,
					height : 380,
					frame : true,
					store : 'ProjectTrackManage',
					sortableColumns : false,//排序功能关闭
					contractCode:'',
					tbar : [ {
						xtype : 'panel',
						frame : true,
						items : [ {
							xtype : 'panel',
							items : [ {
								xtype : 'button',
								text : '刷新页面',
								action : 'refresh'
							} ]
						}, {
							xtype : 'form',
							frame : true,
							layout : {
								type : 'table',
								columns : 3
							},
							defaults : {
								width : 250,
								labelWidth : 80,
								labelAlign : 'right'
							},
							items : [ {
								xtype : 'selector',
								allowBlank : false,
								name : 'contract_content',
								fieldLabel : '当前合同',
								store : Ext.create('XYDYOA.store.ProjectData'),
								flex : 1
							}, {
								xtype : 'displayfield',
								name : 'task_item_reach_flag',
								fieldLabel : '状态',
								value : "",
								editable : false,
								flex : 1,
								renderer : function(value) {
									switch (value) {
									case 1:
										return "已签合同";
									case 0:
										return "未签合同 ";
									default:
										return "";
									}
							}
							}, {
								xtype : 'displayfield',
								name : 'create_date',
								fieldLabel : '签订日期',
								value : "",
								editable : false,
								flex : 1
							} ]
						} ]
					} ],
					bbar : [{
				        xtype: 'pagingtoolbar',
				        store: 'ProjectTrackManage',
				        displayInfo: true
					}],
					initComponent : function() {
						this.columns = [
					            {
									header : "合同code",
									dataIndex : 'contract_code',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "代理商code",
									dataIndex : 'agency_code',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "代理商name",
									dataIndex : 'agency_name',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "合同类型",
									dataIndex : 'contract_type',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "ID",
									dataIndex : 'task_item_id',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "合同类型",
									dataIndex : 'contract_type',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "选项类型",
									dataIndex : 'task_item_type',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "执行阶段",
									dataIndex : 'task_item_name',
									align : 'left',
									flex : 1
								},
								{
									header : "task_item_desc",
									dataIndex : 'task_item_desc',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									header : "状态",
									dataIndex : 'task_item_reach_flag',
									align : 'left',
									flex : 1,
									renderer : function(value, cellmeta, record, rowIndex, columnIndex, store) {
										if (record.data.task_item_type == 1){
										switch (value) {
										case 1:
											return "<span style='color:blue;font-weight:bold'>已完成</span>";
										case 0:
											return "未完成";
										default:
											return "";
										}
										}else if(record.data.task_item_type == 2){
											return value;
										}
									}
								},
								{
									header : "部门",
									dataIndex : 'task_item_dept',
									align : 'left',
									flex : 1,
									hidden : true
								},
								{
									text : "动作",
									dataIndex : 'task_item_action',
									name : 'task_item_action',
									align : 'left',
									flex : 1,
									renderer : function(data,store,value) {
											if (value == "" || value == null){
												return value.data.task_item_name;
											}else if (value.data.task_item_reach_flag==1 && value.data.task_item_type == 1){
												return "<input type='button' value='"+value.data.task_item_name+"' disabled='disabled'/>";
											}
											return "<input type='button' value='"+value.data.task_item_name+"' />";
									}
								}, {
									header : "信息查看",
									dataIndex : 'task_item_view',
									align : 'left',
									flex : 1,
									renderer : function(value) {
										if (value == "" || value == null){
											return value;
										}
										return "<input type='button' value='"+value+"' />";
									}
								}, {
									header : "工作流ID",
									dataIndex : 'wf_id',
									align : 'left',
									flex : 1,
									hidden : true
								},{
									header : "create_date",
									dataIndex : 'create_date',
									align : 'left',
									flex : 1,
									hidden : true
								} ];
						this.callParent(arguments);
					}
				});
