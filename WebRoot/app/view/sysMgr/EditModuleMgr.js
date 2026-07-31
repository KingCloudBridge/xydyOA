Ext.define('XYDYOA.view.sysMgr.EditModuleMgr',{
			extend: 'Ext.form.Panel',
			alias: 'widget.editmodulemgr',
			region : 'east',
			title : '编辑模块',
//			width: 700,
			bodyStyle : 'padding:20px',
//			id: 'mgrform',
			fram: true,
			defaults: {
			xtype: 'textfield',
			labelWidth: 100,
			allowBlank: false,
			blankText: '该项不能为空'
			},
			layout: {type: 'table', columns: 2},
			initComponent : function() {
				this.items= [{
						fieldLabel: '模块编码',
						name: 'module_id',
						readOnly: true
					},{
						xtype: 'image',
						src: '',
						width: 100,
						height: 100,
						border: 2,
						style: 'marginLeft: 20px;border: 2px solid rgb(104, 228, 35)',
						rowspan: 5
					},{
						fieldLabel: '上级模块',
						name: 'parent_id',
						readOnly: true,
						allowBlank: true
					},{
						fieldLabel: '模块名称',
						name: 'module_desc'
					},{
						xtype: 'filefield',
						name: 'icon',
						action: 'put',
						fieldLabel: '模块图标',
						emptyText: '72px * 72px',
						buttonText: '浏览',
						allowBlank: true
					},{
						xtype: 'radiogroup',
						fieldLabel: '状态',
						defaults: {margin: '0 20px 0 0'},
						items: [
						    {boxLabel: '启用', name: 'run_flag', inputValue: '1', checked: true},
						    {boxLabel: '停用', name: 'run_flag', inputValue: '0'}
						]
					},{
						xtype: 'hidden',
						name: 'subsys_id',
						hidden: true
					},{
						xtype: 'hidden',
						name: 'module_flag',
						hidden: true
					},{
						xtype: 'hidden',
						name: 'module_icon',
						hidden: true
					}];
					this.callParent(arguments);
			}
})