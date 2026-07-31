Ext.define('XYDYOA.view.material.SaleOrderDetailList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.saleorderdetaillist',
	region : 'east',
	layout : 'fit',
	width : '70%',
	frame : true,
//	store : 'MSaleOrderDetail',
	store : Ext.create('XYDYOA.store.MSaleOrderDetail'),
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
				   xtype: 'panel',
				   defaults: {
						style:{
								marginLeft:'25px',
								background:'#fcfe6ef2'
						}
					},
				   items:[{
							xtype: 'button', 
							text: '草稿箱',
							action: 'popSaleOrderWin'
						  },{
							xtype: 'button', 
							text: '录入买方信息',
							action: 'popFillAgencyWin'
						  },{
							xtype: 'button', 
							text: '预览销售订单',
							action: 'preview'
						  },{
							xtype: 'button', 
							text: '确认单据导出WORD',
							action: 'confirmSaleOrder'
						  },{
							xtype: 'button', 
							text: '撤销单据',
							action: 'cancleSaleOrder',
							width : 100
						  }
//						  ,{
//							xtype: 'button', 
//							text: '导出销售订单',
//							action: 'exportWord',
//							width : 100
//						  }
						  ]
				 }]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
				        	header : "买方",
							dataIndex : 'agency_name',
							width : 200,
							align : 'center'
						},{
							header : "最终用户",
							dataIndex : 'final_agency',
							width : 200,
							align : 'center'
						},{
							header : "名称",
							dataIndex : 'alias',
							width : 120,
							align : 'center'
				        },{
							header : "规格型号",
							dataIndex : 'spec',
							width : 150,
							align : 'center'
						}, {
							header : "数量",
							dataIndex : 'amount',
							width : 60,
							align : 'center',
				            renderer : function(value) {return '<span style = "color : green; font-weight : bold;font-size:15px;">'+value+'</sapn>';}
						},{
							header : "价格",
							dataIndex : 'price',
							width : 100,
							align : 'center',
							renderer : function(value) {return '<span style = "color : blue; font-weight : bold;font-size:15px;">'+value+'</sapn>';}
								
						},{
							header : "金额",
							dataIndex : 'money',
							width : 80,
							align : 'center',
							renderer : function(value) {return '<span style = "color : red; font-weight : bold;font-size:15px;">'+value+'</sapn>';}
						},{
							header : "发票类型",
							dataIndex : 'invoice_status',
							width : 100,
							align : 'center',
							renderer : function(value) {
								switch (value) {
								case '0':
									return '<span style = "color : #0000D0; font-weight : bold;font-size:15px;">初始化</sapn>';
								case '1':
									return '<span style = "color : blue; font-weight : bold;font-size:15px;">发票先寄</sapn>';
								case '2':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">发票随货</sapn>';
								case '3':
									return '<span style = "color : green; font-weight : bold;font-size:15px;">发票后寄</sapn>';
								case '4':
									return '<span style = "color : #ec78ea; font-weight : bold;font-size:15px;">不开发票</sapn>';
								case '5':
									return '<span style = "color : orange; font-weight : bold;font-size:15px;">等待通知</sapn>';
								default:
									return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
								}
							}
						},{
							header : "单据确认",
							dataIndex : 'is_save',
							width : 120,
							align : 'center',
							renderer : function(value) {
								switch (value) {
								case '0':
									return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">初始化</sapn>';
								case '1':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">已保存待发货</sapn>';
								case 'T':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">临时单据</sapn>';
								case '2':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">发货完成</sapn>';
								default:
									return '<span style = "color : #808080; font-weight : bold;font-size:15px;">异常值</sapn>';
								}
							}
						},{
							header : "单位",
							dataIndex : 'unit',
							width : 30,
							align : 'center'
						},{
				            xtype: 'gridcolumn',
				            dataIndex: 'operate',
				            text: '操作项',
				            align: 'center',
				            renderer: function (value, metaData, record) {
				                var bflag = true;
				                var id = record.id;
				                metaData.tdAttr = 'data-qtip="提示信息"';
				                Ext.defer(function () {
				                    Ext.widget('button', {
				                        renderTo: id,
				                        dock: 'top',
				                        style: 'margin:-5px',
				                        text: '删除',
				                        handler: function () {
				                        	var isSave = record.get('is_save');
				                    		if(isSave=='2'){
				                    			Ext.Msg.alert('提示', '已经生成订单，不可删除');
				                    			return;
				                    		}
				                    		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
				                    			var data = record.data;
				                    			var jsonString = Ext.JSON.encode(data);
				                    			var requestConfig = {
				                    				clientValidation : true,
				                    				url : 'material/delSaleOrderDetail.action',
				                    				params : {jsonString : jsonString},
				                    				method : 'POST',
				                    				callback : function(options, success, response) {
				                    					if (success == true) {
				                    						var sign = "<span style='color:green;font-weight:bold;'>删除成功</span>";
				                    						sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				                    						record.store.load();
				                    					}
				                    					if (success == false) {
				                    						var msg = ['删除失败！'];
				                    						alert(msg.join(''));
				                    					}
				                    				}
				                    			}
				                    			Ext.Ajax.request(requestConfig);
				                    		}}));
				                        }
				                    });
				                }, 50);
				                return Ext.String.format('<div id="{0}"></div>', id);
				            }
				        },{
							header : "单号",
							dataIndex : 'sorder_no',
							width : 180,
							align : 'center'
				        },{
							header : "申请人",
							dataIndex : 'order_emp_name',
							width : 80,
							align : 'center'
						},{
							header : "发生时间",
							dataIndex : 'order_time',
							width : 150,
							align : 'center'
						},{
							header : "主键",
							dataIndex : 'sorder_id',
							width : 30,
							align : 'center'
						}];
        this.callParent(arguments);
	}
});
