Ext.define('XYDYOA.view.approve.ProjectTrackMessage', {
	extend : 'Ext.window.Window',
	alias : 'widget.projecttrackmessage',
	title : '<span class="commoncss">合同跟踪信息</span>',
	layout : 'fit',
	width : 570,
	height : 400,
	closeAction : 'hide',
	shadow : true,
	modal : true,
	titleCollapse : true,
	border : true,
	maximizable : true,
	resizable : true,
	closable : true,
	initComponent : function() {
		this.items = [{	
			xtype : 'form',
			fieldDefaults : {
				labelSeparator : ':',
				labelWidth : 70,
				labelAlign : 'right',
				width : 180,
				msgTarget : 'side'
			},
			bodyPadding : 5,
			frame : true,
			width : 290,
			layout: {
		        type : 'table',
		        columns : 3
		    },
			items:[{
				xtype : 'displayfield',
				name : 'prj_code',
				fieldLabel : 'prj_code',
				hidden : true
			},{
				xtype : 'hiddenfield',
				name : 'agency_code',
				fieldLabel : '代理商编码'
			},{
				xtype : 'hiddenfield',
				name : 'agency_name',
				fieldLabel : '代理商名称'
			},{
				xtype : 'displayfield',
				name : 'contract_content',
				fieldLabel : '当前合同'
			},{
				xtype : 'displayfield',
				name : 'task_reach_flag',
				fieldLabel : '合同状态',
				renderer : function(value) {
					switch (value) {
					case "1":
						return "已签合同";
					case "0":
						return "未签合同 ";
					default:
						return "默认值";
					}
			}
			},{
				xtype : 'displayfield',
				name : 'create_date',
				fieldLabel : '签订日期'
			},{
				xtype : 'combo',
				fieldLabel: '合同附件列表',
				name: 'contract_attachment',
				editable : false,
				store : Ext.create('XYDYOA.store.ProjectTrackContractAttachment'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local'
			},{
				xtype: 'image',
				name : 'attachment',
				border : '5',
				src: '',
				autoScroll : true
			}]
		}],
		this.callParent(arguments);
	}
});