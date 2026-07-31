Ext.define('XYDYOA.view.material.ShipReqDetailList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.shipreqdetaillist',
	region : 'center',
	layout : 'fit',
	columnLines : true,
	frame : true,
//	store : 'MShipReqDetail',
	store : Ext.create('XYDYOA.store.MShipReqDetail'),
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
			   items:[ {
						xtype: 'button', 
						text: '引用销售订单',
						action: 'referenceOrder'
					  },{
						xtype: 'button', 
						text: '发货注意事项',
						action: 'popTemplateWin'
					  },{
						xtype: 'button', 
						text: '上传模板文件',
						action: 'uploadAttachment'
					  },{
						xtype: 'button', 
						text: '发货单预览',
						action: 'preview'
					  },{
						xtype: 'button', 
						text: '确认单据',
						action: 'confrimShipReq'
					  },{
						xtype: 'button', 
						text: '草稿箱',
						action: 'popShipReqWin'
					  }
//					  ,{
//						xtype: 'button', 
//						text: '撤销销售订单',
//						action: 'cancleSaleOrder'
//					  }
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
							width : 300,
							align : 'center'
				        },{
							header : "名称",
							dataIndex : 'alias',
							width : 80,
							align : 'center'
				        },{
							header : "规格型号",
							dataIndex : 'spec',
							width : 150,
							align : 'center'
				        },{
							header : "订单数量",
							width : 80,
							dataIndex : 'order_amount',
							align : 'center'
				        },{
							header : "发货数量",
							width : 80,
							dataIndex : 'amount',
							align : 'center'
				        },{
							header : "单位",
							dataIndex : 'unit',
							width : 40,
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
				                    			Ext.Msg.alert('提示', '已经生成出库单，不可删除');
				                    			return;
				                    		}
	                                		if (Ext.Msg.confirm('提示', '确定你选择的数据要删除吗？', function(btn) { if (btn == 'yes') {
	                                			var data = record.data;
	                                			var jsonString = Ext.JSON.encode(data);
	                                			var requestConfig = {
	                                				clientValidation : true,
	                                				url : 'material/delShipReqDetail.action',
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
			            }];
        this.callParent(arguments);
	}
});
