/**
 *  酒店预定
 * 
 * @author Bridge
 * @2017年4月24日9:49:00
 */
Ext
		.define(
				'XYDYOA.view.financial.BookHotel',
				{
					extend : 'Ext.grid.Panel',
					alias : 'widget.bookhotel',
					region : 'center',
					columnLines : true,
					frame : true,
					store : 'BookHotel',
					tbar : [ {
						xtype : 'panel',
						frame : true,
						layout : {
							type : 'table',
							columns : 1
						},
						items : [ {
							xtype : 'panel',
							frame : true,
							defaults : {
								width : 100,
								margin : 5
							},
							items : [ {
								xtype : 'button',
								text : '刷新页面',
								action : 'refresh'
							} ]
						}, {
							xtype : 'form',
							frame : true,
							name : 'searchform',
							fieldDefaults : {
								labelSeparator : ':',
								labelAlign : 'right',
								labelWidth : 60,
								width : 160,
								margin : 5
							},
							layout : {
								type : 'table',
								columns : 6
							},
							items : [ {
								xtype : 'selector',
								name : 'emp_name',
								fieldLabel : '员工成名',
								hiddenName : 'emp_code',
								store : Ext.create('XYDYOA.store.EmployeeData'),
								width : 200
							}, {
								xtype : 'datefield',
								name : 'arrival_time_begin',
								fieldLabel : '开始日期',
								format : 'Y-m-d',
								editable : false
							}, {
								xtype : 'datefield',
								name : 'arrival_time_end',
								fieldLabel : '截止日期',
								format : 'Y-m-d',
								editable : false
							}, {
								xtype : "combo",
								fieldLabel : "审核状态",
								name : 'order_flag',
								displayField : 'name',
								valueField : 'value',
								value : '',
								typeAhead : false,
								editable : false,
								store : Ext.create('Ext.data.Store', {
									fields : [ 'value', 'name' ],
									data : [ {
										"value" : "0",
										"name" : "提交申请"
									}, {
										"value" : "1",
										"name" : "预定成功"
									}, {
										"value" : "2",
										"name" : "取消作废"
									} ]
								})
							}, {
								xtype : 'button',
								width : 60,
								text : '查询',
								action : 'query'
							}, {
								xtype : 'button',
								width : 60,
								text : '重置',
								action : 'reset'
							} ]
						} ]
					} ],
					selModel : {
						selType : 'checkboxmodel'
					},
					 bbar : [ {
					 xtype : 'pagingtoolbar',
					 store : 'BookHotel',
					 displayInfo : true
					 } ],
					initComponent : function() {
						
						this.columns = [
								{
									header : "id",
									dataIndex : 'id',
									align : 'center',
									flex : 1,
									hidden : true
								},{
									header : "员工code",
									dataIndex : 'emp_code',
									align : 'center',
									flex : 1,
									hidden : true
								},{
									header : "员工姓名",
									dataIndex : 'emp_name',
									align : 'center',
									flex : 1
								},{
									header : "订房城市",
									dataIndex : 'city',
									align : 'center',
									flex : 1
								},{
									header : "目标地点",
									dataIndex : 'destination',
									align : 'center',
									flex : 1
								},
								{
									header : "入住日期",
									dataIndex : 'arrival_date',
									align : 'center',
									flex : 1
								},
								{
									header : "离店日期",
									dataIndex : 'leave_date',
									align : 'center',
									flex : 1
								},
								{
									header : "入住时间",
									dataIndex : 'live_days',
									align : 'center',
									flex : 1
								},
								{
									header : "到店时间",
									dataIndex : 'arrival_time',
									align : 'center',
									format : 'Y-m-d H:i:s',
									flex : 1
								},
								{
									header : "入住人数",
									dataIndex : 'live_persons',
									align : 'center',
									flex : 1
								},
								{
									header : "联系电话",
									dataIndex : 'receive_phone',
									align : 'center',
									flex : 1
								},
								{
									header : "自定价格",
									dataIndex : 'private_price',
									align : 'center',
									flex : 1
								},
								{
									header : "备注",
									dataIndex : 'remark',
									align : 'center',
									flex : 1
								},
								{
									header : "申请发生时间",
									dataIndex : 'occ_time',
									align : 'center',
									format : 'Y-m-d HH:i:s',
									flex : 1
//								},
//								{
//									header : "订单编号",
//									dataIndex : 'order_flag',
//									align : 'center',
//									flex : 1,
//									renderer : function(value) {
//										if (value != null)
//											return "<span style=font-size:12px;>"
//													+ value + "</span>";
//									}
//								},
//								{
//									header : "订单类型",
//									dataIndex : 'order_type',
//									align : 'center',
//									flex : 1,
//									renderer : function(value) {
//										switch (value) {
//										case '0':
//											return '<span style = "color : #C00000; font-weight : bold;">首批订单</sapn>';
//										case '1':
//											return '增订订单';
//										default:
//											return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
//										}
//									}
//								},
//								{
//									header : "是否OEM",
//									dataIndex : 'whether_oem',
//									align : 'center',
//									flex : 0.7,
//									renderer : function(value) {
//										switch (value) {
//										case '0':
//											return '否';
//										case '1':
//											return '<span style = "color : #FF8000; font-weight : bold;font-size:12px;">是</sapn>';
//										default:
//											return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
//										}
//									}
//								},
//								{
//									header : "备注",
//									dataIndex : 'remark',
//									align : 'center',
//									flex : 1,
//									renderer : function(value) {
//										if (value != null)
//											return "<span style=font-size:12px;>"
//													+ value + "</span>";
//									}
								},
								{
									header : "审核状态",
									dataIndex : 'order_flag',
									align : 'center',
									flex : 1,
									renderer : function(value) {
										switch (value) {
										case '0':
											return '<span style = "color : #0000C0; font-weight : bold;font-size:12px;">提交申请</sapn>';
										case '1':
											return '<span style = "color : red; font-weight : bold;font-size:12px;">预定成功</sapn>';
										case '2':
											return '<span style = "color : #00C000; font-weight : bold;font-size:12px;">取消作废</sapn>';
										default:
											return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
										}
									}
								} ];
						this.callParent(arguments);
					}
				});
