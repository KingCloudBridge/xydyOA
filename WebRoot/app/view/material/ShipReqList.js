Ext.define('XYDYOA.view.material.ShipReqList',{
    extend: 'Ext.grid.Panel',
    alias : 'widget.shipreqlist',
    region: 'center',
	layout : 'fit',
	flex: 3,
	frame : true,
//	store : 'MShipReq',
	store : Ext.create('XYDYOA.store.MShipReq',{storeId:'shipReqStore'}),
	selModel: { selType:'checkboxmodel' },
	bbar : [{
        xtype: 'pagingtoolbar',
        store: 'shipReqStore',
        displayInfo: true
	}],
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
				xtype: 'form',
				frame : true,
				layout: {
				        type: 'table',
				        columns: 8
				    },
				defaults : {width : 200,labelWidth : 80,labelAlign : 'right'},
				items:[{
						xtype: 'datefield',
						name:'startDate',
						fieldLabel: '开始日期',
						format:'Y-m-d'
				  	  },{
						xtype: 'datefield',
						name:'endDate',
						fieldLabel: '结束日期',
						format:'Y-m-d'
				  	  },{
						 xtype : 'textfield',
						 name : 'agencyName',
						 fieldLabel : '请选择买方',
						 width : 300,
					  },{
						xtype: "combo",
						name:'isSave',
					    fieldLabel: "出库状态",
					    store: Ext.create('Ext.data.Store', {
		                    fields: ['value', 'name'],
		                    data: [
		                        {"value":"1","name":"已保存待出库"},
		                        {"value":"2","name":"出库完成"},
		                        {"value":"T","name":"临时单据"},
		                        {"value":"ALL","name":"全部"}
		                        ]
		                	}),
                        displayField: 'name',
		                valueField: 'value',
		                typeAhead:false,
		                editable:false 
					},{
						xtype: 'button', 
						text: '查询',
						action: 'refresh',
						width : 60
					  }]
			 	},{ 
			 		xtype: 'button',
			 		action: 'setExpress',
			 		text: '设置物流公司' 
			 	},{ 
			 		xtype: 'button',
			 		action: 'popMemoWin',
			 		text: '录入物流信息' 
			 	},{ 
			 		xtype: 'button',
			 		action: 'uploadOutStock',
			 		text: '上传签收单' 
			 	},{ 
			 		xtype: 'button',
			 		action: 'showShipReqAttachMent',
			 		text: '查看签收单' 
			 	},{
			        xtype: 'button',
			        name:'total_money'
			    }]
		}],
    initComponent: function() {
        this.columns = [{
						header : "物流公司",
						dataIndex : 'express_flag',
						width : 80,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">未设置</sapn>';
							case '1':
								return '<span style = "color : blue; font-weight : bold;font-size:15px;">公司</sapn>';
							case '2':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">四通</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					 },{
						header : "签收完成",
						dataIndex : 'feed_flag',
						width : 80,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : blue; font-weight : bold;font-size:15px;">未签收</sapn>';
							case '1':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">已签收</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					 },{
			        	header : "买方",
						dataIndex : 'agency_name',
						width : 250,
						align : 'left'
					 },{
			        	header : "最终用户",
						dataIndex : 'final_agency',
						width : 250,
						align : 'left'
					 },{
			        	header : "发出金额",
						dataIndex : 'total_money',
						width : 100,
						align : 'left'
					 },{
			        	header : "出库时间",
						dataIndex : 'ship_time',
						width : 150,
						align : 'center'
					 },{
						header : "单据确认",
						dataIndex : 'is_save',
						width : 120,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '1':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">已保存待出库</sapn>';
							case '2':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">出库完成</sapn>';
							case 'T':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">临时单据</sapn>';
							default:
								return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
							}
						}
					 },{
			        	header : "发货单号",
						dataIndex : 'ship_no',
						width : 160,
						align : 'center'
					 },{
			        	header : "发生时间",
						dataIndex : 'occur_time',
						width : 150,
						align : 'center'
					 }];
        this.callParent(arguments);
    }
});
