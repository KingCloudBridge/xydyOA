Ext.define('XYDYOA.view.sysMgr.RoleUser',{
					extend : 'Ext.grid.Panel',
					alias : 'widget.roleuser',
					region : 'center',
					frame: true,
					forceFit: true,
					store : 'Role',
					tbar : [ {
						xtype : 'button',
						text : '刷新',
						action : 'refresh'
					}, {
						xtype : 'button',
						text : '打印',
						action : 'preview'
					}],
					initComponent : function() {
						this.columns = [
									    {header: '角色编码', width: 40, dataIndex: 'role_id'},
									    {header: '角色名称', dataIndex: 'role_name'},
									    {header: '角色描述', dataIndex: 'role_desc'}
									];
						this.callParent(arguments);
					}
				});

