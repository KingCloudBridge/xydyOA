/**
 * 代理商授权列表视图
 * 
 * @author Bridge 2015-6-5
 */
Ext.define('XYDYOA.view.market.MarketAgencyAuthList' ,{
    extend: 'Ext.grid.Panel',
    alias : 'widget.marketagencyauthlist',
	region : 'center',
	columnLines : true,
	height : 380,
	frame : true,
	store : 'MarketAgencyAuth',
	tbar: [{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   items:[{
						xtype: 'button', 
						text: '刷新页面',
						action: 'refresh'
					  },{
						xtype: 'button', 
						text: '添加授权',
						action: 'addAgencyAuth'
					  },{
						xtype: 'button', 
						text: '修改授权',
						action: 'updateAgencyAuth'
					  },{
						xtype: 'button', 
						text: '删除授权',
						action: 'delAgencyAuth'
					  },{
							xtype: 'button', 
							text: '查看授权附件',
							action: 'showAuthAttachment'
					  }]
			 },{
				xtype: 'form',
				frame : true,
				layout: {
				        type: 'table',
				        columns: 7
				    },
				defaults : {width : 180,labelWidth : 80,labelAlign : 'right'},
				items:[{
					xtype : 'selector',
					name : 'agency_name',
					fieldLabel : '代理商名称',
					hiddenName : 'agency_code',
					value:"",
					store : Ext.create('XYDYOA.store.DealerData'),
					flex:1
						},{
				  		xtype : 'selector',
						name : 'prj_name',
						fieldLabel : '项目名称',
						hiddenName : 'prj_code',
						value:"",
						store : Ext.create('XYDYOA.store.ProjectData'),
						width : 180
					},{
						xtype : 'datefield',
						name : 'sign_bdate',
						fieldLabel : '授权起始日期',
						format : 'Y-m-d',
						value:"",
						editable : false,
						width : 180
					},{
						xtype : 'datefield',
						name : 'sign_edate',
						fieldLabel : '授权截止日期',
						format : 'Y-m-d',
						value:"",
						editable : false,
						width : 180
					},{
						xtype: 'button', 
						text: '查询',
						action: 'query',
						width : 90
					  },{
							xtype: 'button', 
							text: '重置',
							action: 'reset',
							width : 90
						  }]
			 }]
		}],
		selModel: {selType:'checkboxmodel' }, 
		bbar : [{ 
			xtype: 'pagingtoolbar',
			store:'MarketAgencyAuth', 
			displayInfo: true 
			}],		
    initComponent: function() {
		var renderGrant = function(value) {
			switch (value) {
			case '0':
				return "区域授权";
			case '1':
				return "项目授权";
			default:
				return "异常值";
			}
		};
        this.columns = [{
			header : "代理商代码",
			dataIndex : 'agency_code',
			align : 'left',
			flex : 1
        },{
			header : "代理商名称",
			dataIndex : 'agency_name',
			align : 'left',
			flex : 1
		}, {
			header : "项目名称",
			dataIndex : 'prj_name',
			align : 'left',
			flex : 1
		}, {
			header : "授权方式",
			dataIndex : 'auth_type',
			align : 'left',
			flex : 1,
			renderer : renderGrant
		},{
			header : "授权起始日期",
			dataIndex : 'auth_bdate',
			align : 'left',
			flex : 1,
			xtype : 'datecolumn',
			format : 'Y-m-d'
		}, {
			header : "授权结束日期",
			dataIndex : 'auth_edate',
			align : 'left',
			flex : 1,
			xtype : 'datecolumn',
			format : 'Y-m-d',
			renderer : function(value) {
				if (new Date(value)<new Date()){
					return "<span style='color:red;font-weight:bold;'>已到期</sapn>";
				}else{
					return value;
				}
			}
		}, {
			header : "授权内容",
			dataIndex : 'auth_content',
			align : 'left',
			flex : 1
		}, {
			header : "备注",
			dataIndex : 'auth_desc',
			align : 'left',
			flex : 1
		}, 
		{
			header : "授权日期",
			dataIndex : 'sign_date',
			align : 'left',
			flex : 1,
			xtype : 'datecolumn',
			format : 'Y-m-d'
		},{
			header : "批准人",
			dataIndex : 'sign_emp_name',
			align : 'left',
			flex : 1
		},{
			header : "快递信息",
			dataIndex : 'delivery_info',
			align : 'left',
			flex : 1
		},{
			header : "申请员工",
			dataIndex : 'request_emp_name',
			align : 'left',
			flex : 1
		},{
			header : "批准日期",
			dataIndex : 'request_date',
			align : 'left',
			flex : 1
		}];
        this.callParent(arguments);
    }
});
