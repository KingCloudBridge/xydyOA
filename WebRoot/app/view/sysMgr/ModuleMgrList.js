Ext.define('XYDYOA.view.sysMgr.ModuleMgrList',{
					extend : 'Ext.tree.Panel',
					alias : 'widget.modulemgrlist',
					region : 'center',
					title : '模块列表',
					id: 'listmgrform',
					width: 310,
					columnLines : true,
					frame : true,
					forceFit: true,
					store : 'RoleModule',
					rootVisible: false,
					renderTo: Ext.getBody(),
					//工具栏
					tbar : [{
							xtype : 'button',
							text : '刷新',
							action : 'refresh'
						},{
							xtype : 'button',
							text : '保存',
							action : 'save'
						}],
				    initComponent: function() {
								this.columns= [{
								xtype: 'treecolumn',
					            header: '模块名称(ID)',
					            width: 300,
					            dataIndex: 'module_desc',
					            renderer: function(value, metaData, record){ return record.get('module_desc')+'('+record.get('module_id')+')';}
							}];
							this.callParent(arguments);
						}
});