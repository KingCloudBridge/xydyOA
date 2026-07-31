Ext.define('XYDYOA.view.material.InStockDetailList',{
	extend: 'Ext.grid.Panel',
    alias : 'widget.instockdetaillist',
	region : 'center',
	layout : 'fit',
	columnLines : true,
	frame : true,
	store : 'MInStockDetail',
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
			   xtype: 'panel',
			   items:[{
						xtype: 'button', 
						text: '引用采购订单',
						action: 'referenceOrder'
					  },{
						xtype: 'button', 
						text: '确认入库',
						action: 'saveInStock'
					  },{
						xtype: 'button', 
						text: '选择临时单据',
						action: 'queryTempInStock'
					  },{
						xtype: 'button', 
						text: '入库问题记录',
						action: 'popQuestionWin'
					  },{
						xtype: 'button', 
						text: '新增问题记录',
						action: 'addInStockQuestion'
					  },{
						xtype: 'button', 
						text: '删除问题记录',
						action: 'delInStockQuestion'
					 }]
			 }]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
							xtype: 'rownumberer'
				        },{
							header : "分类",
							dataIndex : 'kind',
							width : 50,
							align : 'center'
				        },{
							header : "单号",
							dataIndex : 'in_no',
							width : 150,
							align : 'center'
				        },{
							header : "供货商",
							dataIndex : 'agency_name',
							width : 200,
							align : 'center'
				        },{
							header : "名称",
							dataIndex : 'name',
							width : 180,
							align : 'center'
				        },{
							header : "规格型号",
							dataIndex : 'spec',
							width : 180,
							align : 'center'
				        },{
							header : "订单数量",
							dataIndex : 'order_amount',
							width : 80,
							align : 'center'
				        },{
							header : "剩余数量",
							width : 80,
							dataIndex : 'remain_amount',
							align : 'center'
				        },{
							header : "入库数量",
							width : 80,
							dataIndex : 'in_amount',
							align : 'center'
				        },{
							header : "单位",
							dataIndex : 'unit',
							width : 40,
							align : 'center'
				        },{
							header : "批号",
							dataIndex : 'lot_no',
							align : 'center'
				        },{
							header : "效期",
							dataIndex : 'exp_date',
							align : 'center'
				        },{
							header : "单据确认",
							dataIndex : 'is_save',
							width : 100,
							align : 'center',
							renderer : function(value) {
								switch (value) {
								case '0':
									return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">未确认</sapn>';
								case '1':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">已确认</sapn>';
								case '2':
									return '<span style = "color : red; font-weight : bold;font-size:15px;">订单已生成</sapn>';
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
			                    var id = record.id;//Ext.id();
			                    metaData.tdAttr = 'data-qtip="提示信息"';
			                    Ext.defer(function () {
			                        Ext.widget('button', {
			                            renderTo: id,
			                            dock: 'top',
			                            style: 'margin:-5px',
			                            text: '删除',
//			                            disabled: bflag,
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
	                                				url : 'material/delInStockDetail.action',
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
							header : "发票号",
							dataIndex : 'invoice_no',
							align : 'center'
				        },{
							header : "库房",
							dataIndex : 'stock',
							align : 'center'
				        },{
							header : "备注",
							dataIndex : 'memo',
							align : 'center'
				        },{
							header : "主键",
							dataIndex : 'in_id',
							align : 'center'
				        }];
        this.callParent(arguments);
	}
});
