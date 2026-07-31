Ext.define('XYDYOA.view.material.PurchaseReqDetailList' ,{
	extend: 'Ext.grid.Panel',
    alias : 'widget.purchasereqdetaillist',
    title:'采购申请列表',
	layout : 'fit',
	region : 'east',
	width : '70%',
	frame : true,
	store : 'MPurchaseReqDetail',
	tbar:[{
		xtype: 'panel',
		frame : true,
		items:[{
				   xtype: 'panel',
				   defaults: {
						style:{
								marginLeft:'25px',
								background:'aquamarine'
						}
					},
				   items:[{
							xtype: 'button', 
							text: '选择单据',
							action: 'chosePurchaseReq'
						  },{
							xtype: 'button', 
							text: '确认单据',
							action: 'updatePurchaseReq'
						  },{
							xtype : 'button',
							text : '部门审核',
							action : 'deptConfirm'
						  },{
							xtype: 'button', 
							text: '录入供货商',
							action: 'fillAgency'
						  },{
							xtype : 'button',
							text : '生成采购订单',
							action : 'createPurchaseOrder'
						 },{
							xtype: 'button', 
							text: '撤销单据',
							action: 'canclePurchaseOrder',
							width : 100
						  }]
				 }]
		}],
	selModel: { selType:'checkboxmodel' },
    initComponent: function() {
        this.columns = [{
        				xtype: 'rownumberer'
			        },{
						header : "单号",
						dataIndex : 'req_no',
						width : 120,
						align : 'center'
			        },{
						header : "名称",
						dataIndex : 'name',
						width : 120,
						align : 'center'
			        }, {
						header : "规格型号",
						dataIndex : 'spec',
						width : 150,
						align : 'center'
					}, {
						header : "数量",
						dataIndex : 'amount',
						width : 60,
						align : 'center',
			            renderer : function(value) {
					        	   return '<span style = "color : red; font-weight : bold;font-size:15px;">'+value+'</sapn>';
						}
					},{
						header : "单位",
						dataIndex : 'unit',
						width : 30,
						align : 'center'
					},{
						header : "供应商",
						dataIndex : 'agency_name',
						width : 200,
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
						header : "部门审核",
						dataIndex : 'dept_confirm_flag',
						width : 80,
						align : 'center',
						renderer : function(value) {
							switch (value) {
							case '0':
								return '<span style = "color : #0000C0; font-weight : bold;font-size:15px;">未审核</sapn>';
							case '1':
								return '<span style = "color : red; font-weight : bold;font-size:15px;">已审核</sapn>';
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
//		                            disabled: bflag,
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
                                				url : 'material/delPurchaseReqDetail.action',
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
						header : "申请人",
						dataIndex : 'req_emp_name',
						width : 80,
						align : 'center'
					},{
						header : "申请时间",
						dataIndex : 'req_time',
						width : 150,
						align : 'center'
					},{
						header : "主键",
						dataIndex : 'req_id',
						width : 30,
						align : 'center'
					}];
        this.callParent(arguments);
	}
});
