/**
 * 编辑药盒发货单药盒明细视图
 * @author Pumbaa
 * @2015年12月25日14:05:33
 */
Ext.define('XYDYOA.view.cassette.EditYhCassetteShipDetail', {
	extend : 'Ext.window.Window',
	alias : 'widget.edityhcassetteshipdetail',
	title : '<span class="commoncss">修改药盒发货单</span>',
	layout : 'fit',
	width : 1200,
	height : 500,
	closeAction : 'hide',
	resizable : true,
	shadow : true,
	modal : true,
	border : true,
	maximizable : true,
	closable : true,
	saveOrUpdate : '1',
	tbar: [{
		xtype: 'button',
		text : '添加药盒',
		action : 'adddetail',
		disabled : true
	},{
		xtype: 'button',
		text : '删除药盒',
		action : 'deldetail'
	},{
		xtype: 'button',
		text : '确定',
		action : 'save'
	},{
		xtype: 'button',
		text : '关闭',
		action : 'closedetailwin'
	}],
	initComponent : function() {
		this.items = [{
			xtype : 'grid',
			store: 'YhCassetteShipDetail',
			region : 'center',
            selType : "checkboxmodel",
            selModel: { selType:'checkboxmodel' },
            bbar : [{
        	    xtype: 'pagingtoolbar',
        	    store: 'YhCassetteShipDetail',
        	    displayInfo: true
            }],
            plugins : [
				Ext.create('Ext.grid.plugin.CellEditing',{
					clicksToEdit : 1, // 设置单击单元格编辑
					autoCancel : false,
				})
			],
			 tbar : [{
            	xtype : 'form',
    			bodyPadding : 5,
//    			width : 1180,
    			maxHeight : 400,
    			autoScroll : true,
    			frame : true,
    			layout: {
			        type: 'table',
			        columns: 3
    			},
    			fieldDefaults : {
    				labelSeparator : ':',
    				labelWidth : 80,
    				labelAlign : 'right',
    				msgTarget : 'side',
    				width : 250
    			},
    			items : [ {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red">*</font>编号',
    		        name: 'ship_no',
    		        allowBlank: false,
    		        readOnly : true,
    		        fieldStyle : {background : '#DFE9F6'}
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red">*</font>医院',
    		        name: 'hosp_code_ref',
    		        allowBlank: false,
    		        readOnly : true,
    		        fieldStyle : {background : '#DFE9F6'}
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red">*</font>订单编号',
    		        name: 'order_no',
    		        allowBlank: false,
    		        readOnly : true,
    		        fieldStyle : {background : '#DFE9F6'}
    			}, {
    				xtype : 'datefield',
    				name : 'order_date',
    				fieldLabel : '<font color = "red">*</font>订单日期',
    				allowBlank : false,
    				blankText : '不能为空！',
    				editable : false,
    				format : 'Y-m-d'
    			}, {
    				xtype : 'datefield',
    				name : 'ship_date',
    				fieldLabel : '<font color = "red">*</font>发货日期',
    				allowBlank : false,
    				blankText : '不能为空！',
    				editable : false,
    				format : 'Y-m-d',
    				value : new Date()
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '<font color = "red">*</font>送货单号',
    		        name: 'track_no',
    		        allowBlank: false,
    				blankText: '送货单号不能为空'
    			}, {
    				xtype: 'textfield',
    		        fieldLabel: '备注',
    		        name: 'remark'	
    			}, {
    				xtype : 'hiddenfield',
    				name : 'ship_id',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'hosp_code',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'ship_emp',
    				value : Ext.util.Cookies.get('empSn')
    			}, {
    				xtype : 'hiddenfield',
    				name : 'confirm_flag',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'confirm_emp',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'confirm_date',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'machine_type',
    				value : ''
    			}, {
    				xtype : 'hiddenfield',
    				name : 'machine_qty',
    				value : ''
    			}]
			 }],
			columns : [ {
				header : '项目ID',
				dataIndex : 'item_id',
				flex : 0.5,
				hidden : true
			}, {
				header : '对应订单编号',
				dataIndex : 'order_item_id',
				flex : 0.5,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			}, {
				header : '药盒ID',
				dataIndex : 'cas_id',
				flex : 1
			}, {
				header : '药盒颜色',
				dataIndex : 'cas_code_ref',
				flex : 1,
				renderer : function(value) {
					switch (value) {
					case '蓝色':
						return '<span style = "color : #0000C0; font-weight : bold;font-size:12px;">' + value + '</sapn>';
					default:
						return value;
					}
				}
			}, {
				header : '药品',
				dataIndex : 'drug_name',
				flex : 2,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			}, {
				header : '规格',
				dataIndex : 'drug_spec',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			}, {
				header : '厂家',
				dataIndex : 'manufacture',
				flex : 3,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			}, {
				header : "高低杯",
				dataIndex : 'cup',
				align : 'center',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			},{
	        	header : "羽根",
				dataIndex : 'vane',
				align : 'center',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			},{
	        	header : "杯号",
				dataIndex : 'slidingholder',
				align : 'center',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			},{
	        	header : "下出口",
				dataIndex : 'tip',
				align : 'center',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			},{
	        	header : "挡片",
				dataIndex : 'partition_plate',
				align : 'center',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			},{
	        	header : "十转电机",
				dataIndex : 'rpm',
				align : 'center',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			},{
	        	header : "剪短",
				dataIndex : 'gue_flag',
				align : 'center',
				flex : 1,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			}, {
				header : '数量',
				dataIndex : 'cas_qty',
				flex : 0.5,
				renderer:function(value){
	        	if (value != null)
	        		return "<span style=font-size:12px;>" + value + "</span>";
	        	}
			}, {
				header : '发货状态',
				dataIndex : 'ship_status',
				flex : 1,
				editor : {
					xtype : 'combo',
					name : 'ship_status',
					queryDelay : 300,
					triggerAction : 'all',
					store : new Ext.data.SimpleStore({
						fields : ['code', 'name'],
						data : [['1', '本次发货'], ['2', '下次发货'], ['3', '不能制作']]
					}),
					valueField : 'code',
					displayField : 'name',
					editable : false,
					queryMode : 'local'
				},
				renderer : function(value) {
					switch (value) {
					case '1':
						return '<span style = "color : #00C000; font-weight : bold;font-size:12px;">本次发货</sapn>';
					case '2':
						return '<span style = "color : #0000C0; font-weight : bold;font-size:12px;">下次发货</sapn>';
					case '3':
						return '<span style = "color : #C00000; font-weight : bold;font-size:12px;">不能制作</sapn>';
					default:
						return '<span style = "color : #808080; font-weight : bold;font-size:12px;">异常值</sapn>';
					}
				}
			}, {
				header : '备注',
				dataIndex : 'cas_remark',
				flex : 1,
				editor : {
					xtype : 'textfield',
					name : 'cas_remark'
				}
			}]
		}]

		this.callParent(arguments);
	}
});