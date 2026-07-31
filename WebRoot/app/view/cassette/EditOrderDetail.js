Ext.define('XYDYOA.view.cassette.EditOrderDetail',{
	extend: 'Ext.window.Window',
	alias: 'widget.editorderdetail',
	title : '<span class="commoncss">修改药盒参数</span>',
	layout : 'fit',
	width : 300,
	height : 300,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
	initComponent : function(){
		this.items = [{
            xtype: 'form',
            fieldDefaults: {
				labelSeparator: ':', 				
 				msgTaret: 'side',				
// 				margin: '10',
 				width : 250,
 				labelWidth : 70,
 				labelAlign : 'left'
			},
			bodyPadding: 5,
			frame: true,
			layout: {
		        type : 'table',
		        columns : 1
		    },
            items: [{
				xtype : 'combo',
				name : 'cup',
				fieldLabel : '高低杯',
				allowBlank : true,
				store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'name'],
                    data: [
                        {"value":"SS","name":"SS"},
                        {"value":"S","name":"S"},
                    ]
                }),
                displayField: 'name',
                valueField: 'value',
                typeAhead:false,
                editable:false,
                allowBlank: false,
				blankText: '高低杯不能为空',
			
			},{
            	xtype : 'selector',
				name : 'vane',
				fieldLabel : '羽根',
				hiddenName : 'vane_code',
				value : "",
				store : Ext.create('XYDYOA.store.YhPartTypeData'),
				allowBlank: false,
				blankText: '羽根不能为空',
			},{
				xtype : 'combo',
				name : 'slidingholder',
				fieldLabel : '杯号',
				allowBlank : true,
				store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'name'],
                    data: [
                        {"value":"1","name":"1"},
                        {"value":"2","name":"2"},
                        {"value":"3","name":"3"},
                        {"value":"4","name":"4"},
                        {"value":"5","name":"5"},
                        {"value":"6","name":"6"},
                        {"value":"7","name":"7"},
                        {"value":"8","name":"8"},
                        {"value":"9","name":"9"},
                        {"value":"10","name":"10"},

                    ]
                }),
                displayField: 'name',
                valueField: 'value',
                typeAhead:false,
                editable:false,
                allowBlank: false,
				blankText: '杯号不能为空',
			
		},{
				xtype : 'combo',
				name : 'tip',
				fieldLabel : '下出口',
				allowBlank : true,
				store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'name'],
                    data: [
                        {"value":"75","name":75},
                        {"value":"80","name":"80"},
                        {"value":"85","name":"85"},
                        {"value":"90","name":"90"},
                        {"value":"95","name":"95"},
                        {"value":"100","name":"100"},
                        {"value":"105","name":"105"},
                        {"value":"110","name":"110"},
                        {"value":"115","name":"115"},
                        {"value":"120","name":"120"},
                        {"value":"125","name":"125"},
                        {"value":"135","name":"135"},
                        {"value":"145","name":"145"},
                        {"value":"155","name":"155"},
                    ]
                }),
                displayField: 'name',
                valueField: 'value',
                typeAhead:false,
                editable:false,
                allowBlank: false,
				blankText: '下出口不能为空',
			},{
				xtype : 'combo',
				name : 'partition_plate',
				fieldLabel : '挡片',
				allowBlank : true,
				store: Ext.create('Ext.data.Store', {
	                   fields: ['value', 'name'],
	                   data: [
	                       {"value":"A","name":"A"},
	                       {"value":"B","name":"B"},
	                       {"value":"C","name":"C"},
	                       {"value":"D","name":"D"},
	                       {"value":"E","name":"E"},
	                       {"value":"长刷","name":"长刷"},
	                       {"value":"短刷","name":"短刷"},
	                       {"value":"BELT","name":"BELT"},
	                       {"value":"长上","name":"长上"},
	                       {"value":"长下","name":"长下"},
	                       {"value":"短上","name":"短上"},
	                       {"value":"短下","name":"短下"}
	                   ]
	               }),
	                displayField: 'name',
	                valueField: 'value',
	                typeAhead:false,
	                editable:false ,
	                allowBlank: false,
					blankText: '挡片不能为空',
				
			},{
					xtype : 'textfield',
					fieldLabel : '挡片高度',
					regex: /^\d+(\.\d{1,2})?$/,
					regexText: '请输入正确的数据类型',
					name : 'ppheight',
					allowBlank: false,
					
			},{
				xtype : 'combo',
				name : 'rpm',
				fieldLabel : '十转电机',
				allowBlank : true,
				store: Ext.create('Ext.data.Store', {
	                   fields: ['value', 'name'],
	                   data: [
	                       {"value":"10转","name":"10转"},
	                       {"value":"胶粘","name":"胶粘"},
	                       {"value":"10转&胶粘","name":"10转&胶粘"},
	                       {"value":"","name":"不建议"},
	                   ]
	               }),
	                displayField: 'name',
	                valueField: 'value',
	                typeAhead:false,
	                editable:false,
			},{
            	xtype : 'hidden',
				name : 'drug_code',
				value:''
			},{
            	xtype : 'hidden',
				name : 'ship_status',
				value:''
			},{
            	xtype : 'hidden',
				name : 'cas_result',
				 value:''
			},{
            	xtype : 'hidden',
				name : 'fee_type',
				 value:''
			},{
            	xtype : 'hidden',
				name : 'drug_name',
				 value:''
			},{

            	xtype : 'hidden',
				name : 'drug_goodsname',
				value:''
			},{
            	xtype : 'hidden',
				name : 'drug_spec',
				 value:''
			},{
            	xtype : 'hidden',
				name : 'cas_code',
				 value:''
			}]
		}], 
		this.buttons = [{
			text : '保存',
			action : 'save'
		},{
			text : '关闭',
			scope : this,
			handler : this.close
		} ];

		this.callParent(arguments);
	
	}
})
//Ext.define('XYDYOA.view.cassette.AddAsmDetail', {
//	extend: 'Ext.form.Panel',
//	alias: 'widget.addasmdetail',
//	region: 'south',
//	width: '100%',
//	title: '<span class="commoncss">药盒装配详情</span>',
////	height: 700,
//	initComponent: function() {
//	  	this.items = [{
//            xtype: 'form',
//            fieldDefaults: {
//				labelSeparator: ':', 				
// 				msgTaret: 'side',				
//// 				margin: '10',
// 				width : 250,
// 				labelWidth : 70,
// 				labelAlign : 'left'
//			},
//			bodyPadding: 5,
//			frame: true,
//			layout: {
//		        type : 'table',
//		        columns : 1
//		    },
//            items: [{
//				xtype : 'combo',
//				name : 'cup',
//				fieldLabel : '高低杯',
//				allowBlank : true,
//				store: Ext.create('Ext.data.Store', {
//                    fields: ['value', 'name'],
//                    data: [
//                        {"value":"SS","name":"SS"},
//                        {"value":"S","name":"S"},
//                    ]
//                }),
//                displayField: 'name',
//                valueField: 'value',
//                typeAhead:false,
//                editable:false,
//                allowBlank: false,
//				blankText: '高低杯不能为空',
//			
//			},{
//            	xtype : 'selector',
//				name : 'vane',
//				fieldLabel : '羽根',
//				hiddenName : 'vane_code',
//				value : "",
//				store : Ext.create('XYDYOA.store.YhPartTypeData'),
//				allowBlank: false,
//				blankText: '羽根不能为空',
//			},{
//				xtype : 'combo',
//				name : 'slidingholder',
//				fieldLabel : '杯号',
//				allowBlank : true,
//				store: Ext.create('Ext.data.Store', {
//                    fields: ['value', 'name'],
//                    data: [
//                        {"value":"1","name":"1"},
//                        {"value":"2","name":"2"},
//                        {"value":"3","name":"3"},
//                        {"value":"4","name":"4"},
//                        {"value":"5","name":"5"},
//                        {"value":"6","name":"6"},
//                        {"value":"7","name":"7"},
//                        {"value":"8","name":"8"},
//                        {"value":"9","name":"9"},
//                        {"value":"10","name":"10"},
//
//                    ]
//                }),
//                displayField: 'name',
//                valueField: 'value',
//                typeAhead:false,
//                editable:false,
//                allowBlank: false,
//				blankText: '杯号不能为空',
//			
//		},{
//				xtype : 'combo',
//				name : 'tip',
//				fieldLabel : '下出口',
//				allowBlank : true,
//				store: Ext.create('Ext.data.Store', {
//                    fields: ['value', 'name'],
//                    data: [
//                        {"value":"75","name":75},
//                        {"value":"80","name":"80"},
//                        {"value":"85","name":"85"},
//                        {"value":"90","name":"90"},
//                        {"value":"95","name":"95"},
//                        {"value":"100","name":"100"},
//                        {"value":"105","name":"105"},
//                        {"value":"110","name":"110"},
//                        {"value":"120","name":"120"},
//                        {"value":"125","name":"125"},
//                        {"value":"135","name":"135"},
//                        {"value":"145","name":"145"},
//                        {"value":"155","name":"155"},
//                    ]
//                }),
//                displayField: 'name',
//                valueField: 'value',
//                typeAhead:false,
//                editable:false,
//                allowBlank: false,
//				blankText: '下出口不能为空',
//			},{
//				xtype : 'combo',
//				name : 'partition_plate',
//				fieldLabel : '挡片',
//				allowBlank : true,
//				store: Ext.create('Ext.data.Store', {
//	                   fields: ['value', 'name'],
//	                   data: [
//	                       {"value":"A","name":"A"},
//	                       {"value":"B","name":"B"},
//	                       {"value":"C","name":"C"},
//	                       {"value":"D","name":"D"},
//	                       {"value":"E","name":"E"},
//	                   ]
//	               }),
//	                displayField: 'name',
//	                valueField: 'value',
//	                typeAhead:false,
//	                editable:false ,
//	                allowBlank: false,
//					blankText: '挡片不能为空',
//				
//			},{
//					xtype : 'textfield',
//					fieldLabel : '挡片高度',
//					regex: /^\d+(\.\d{1,2})?$/,
//					regexText: '请输入正确的数据类型',
//					name : 'ppheight',
//					allowBlank: false,
//					blankText: '挡片高度不能为空',
//			},{
//				xtype : 'combo',
//				name : 'rpm',
//				fieldLabel : '十转电机',
//				allowBlank : true,
//				store: Ext.create('Ext.data.Store', {
//	                   fields: ['value', 'name'],
//	                   data: [
//	                       {"value":"10转","name":"10转"},
//	                       {"value":" ","name":"不建议"},
//	                   ]
//	               }),
//	                displayField: 'name',
//	                valueField: 'value',
//	                typeAhead:false,
//	                editable:false,
//	                value:''
//			},{
//				xtype : 'textfield',
//				fieldLabel : '备注',
//				name : 'remark'
//			}]
//		}]
//	  	this.callParent(arguments);
//  	}
//})