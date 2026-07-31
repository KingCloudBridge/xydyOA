Ext.define('XYDYOA.view.dict.DictAgencyList',{
	extend: 'Ext.grid.Panel',
	alias: 'widget.dictagencylist',
	region: 'center',
	columnLines: true,
	height: 380,
	frame: true,
	store: 'DictAgency',
	tbar:  [ {
		xtype : 'panel',
		frame : true,
	
		items : [ {
			layout : {
			type : 'table',
			columns : 6
		},defaults : {
			left:'0px',
			width : 100,
			labelWidth : 30,
			labelAlign : 'left'
		},
		frame : true,
		xtype : 'panel',	
		items : [
//		         {
//				xtype: 'button',
//				text: '刷新页面',
//				action: 'refresh'
//			}, 
			{
				xtype: 'button',
				text: '添加客户',
				action: 'addAgency'
			}, {
				xtype: 'button',
				text: '修改客户',
				action: 'updateAgency'
			},{
				xtype: 'button',
				text: '删除客户',
				action: 'delAgency'
			},{
				xtype: 'button',
				text: '添加联系人',
				action: 'addUser'
			},{
				xtype: 'button',
				text: '添加资质',
				action: 'addQulification'
			}]
		}, {
				xtype : 'form',
				frame : true,
				layout : {
				type : 'table',
				columns : 4
			},
				defaults : {
				left:'0px',
				width : 400,
				labelWidth : 60,
				labelAlign : 'left'
			},
			items : [{
				 xtype : 'textfield',
				 name : 'agency_name',
				 fieldLabel : '请选择客户',
				 width : 300,
			  }, {
				xtype : 'combo',
				fieldLabel : '省',
				name : 'agency_province',
				editable : false,
				store : Ext.create('XYDYOA.store.DictCProvince'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : true,
				labelWidth : 20,
				width : 100,
				value : '' 
			}, {
				xtype : 'combo',
				fieldLabel : '市',
				name : 'agency_city',
				editable : false,
				store : Ext.create('XYDYOA.store.DictCCity'),
				displayField : 'name',
				valueField : 'code',
				queryMode : 'local',
				allowBlank : true,
				labelWidth : 20,
				width : 100,
				value : ''
			}, {
				xtype : 'textfield',
				name : 'py_code',
				fieldLabel : '编码',
				allowBlank : true,
				width : 200,
				labelWidth : 30
			}]
		},{
			xtype : 'button',
			width:60,
			text : '查询',
			action : 'refresh'
		},{
			xtype:'button',
			width:60,
			text:'重置',
			action:'reset'
		}]
	} ],
	selModel: { selType:'checkboxmodel' },
	bbar : [{
	        xtype: 'pagingtoolbar',
	        store: 'DictAgency',
	        displayInfo: true
    }],
	initComponent: function() {
		this.columns = [{
						header: '机构编号',
						align: 'center',
						width:60,
						dataIndex: 'agency_code'
					},{
						header: '机构名称',
						align: 'center',
						width:150,
						dataIndex: 'agency_name'
					},{
						header: '机构别名',
						align: 'center',
						width:100,
						dataIndex: 'agency_alias'
					},{
						header: '地址',
						align: 'center',
						width:200,
						dataIndex: 'agency_address'		
					},{
						header: '发票名称',
						align: 'center',
						width:150,
						dataIndex: 'bill_name'
					},{
						header: '类型',
						align: 'center',
						width:50,
						dataIndex: 'bill_type',
						renderer: function(value) {
							switch(value){
								case '0':
								 	return "<span style='color:green;font-weight:bold;'>普票</sapn>";
								 	break;
								case '1':
									return "<span style='color:green;font-weight:bold;'>专票</sapn>";
									 break;
								default:
									return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
							}
						}
					},{
						header: '快递地址',
						align: 'center',
						width:200,
						dataIndex: 'express_address'		
					},{
						header: '电话',
						align: 'center',
						width:100,
						dataIndex: 'phone'		
					},{
						header: '联系人',
						align: 'center',
						width:100,
						dataIndex: 'relationship'	
					},{
						header: '银行',
						align: 'center',
						width:200,
						dataIndex: 'bank'	
					},{
						header: '账号',
						align: 'center',
						width:150,
						dataIndex: 'account'	
					},{
						header: '税号',
						align: 'center',
						width:150,
						dataIndex: 'fax'	
					},{
						header: '城市',
						align: 'center',
						width:80,
						dataIndex: 'agency_city_ref'
					},
					/*{
						xtype: 'templatecolumn',
						itemId : 'agencyinfo',
						header: '简介',
						align: 'center',
						flex: 1,
						tpl: '<a style="color:blue;font-weight:bolder;cursor:pointer">简介</a>'
					},{
						header: '邮编',
						align: 'center',
						flex: 2,
						dataIndex: 'agency_zip_code'		
					},{
						header: '官网',
						align: 'center',
						flex: 1,
						dataIndex: 'agency_url',
						renderer: function(value) {
							if(value == 'http://')
								return '空'		
							else if (value)
								return '<div style="width:100%;height:100%;background-color:lightblue;float:left;"><a href="'+value+'" target="MainFrame">网址</a></div>'
							else	
								return '空'
						}
					},{
						header: '微信号',
						align: 'center',
						flex: 2,
						dataIndex: 'official_accounts'			
					},*/
					{
						header: '类型',
						align: 'center',
						width:50,
						dataIndex: 'agency_type',
						renderer: function(value) {
							switch(value){
								case '0':
								 	return "<span style='color:green;font-weight:bold;'>其它</sapn>";
								 	break;
								case '1':
									return "<span style='color:green;font-weight:bold;'>代理商</sapn>";
									 break;
								case '2':
								 	return "<span style='color:green;font-weight:bold;'>医疗机构</sapn>";
								 	break;
								case '3':
								 	return "<span style='color:green;font-weight:bold;'>供货商</sapn>";
								 	break;
								default:
									return "<span style='color:red;font-weight:bold;'>异常值</sapn>";
							}
						}
					},{
						header: '备注',
						align: 'center',
						width:200,
						dataIndex: 'memo'		
					}];
			this.callParent(arguments);
	}
});