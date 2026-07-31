Ext.define('XYDYOA.view.cassette.AddCassetteOrderInfo', {
    extend: 'Ext.window.Window',
    alias : 'widget.addcassetteorderinfo',
	title : '<span class="commoncss">新建药盒订单</span>',
	layout : 'fit',
	width : 380,
	height : 480,
	closeAction : 'hide',
	resizable : false,
	shadow : true,
	modal : true,
	border : true,
	maximizable : false,
	closable : true,
//	animateTarget : Ext.getBody(),
    saveOrUpdate:'',
    initComponent: function() {
        this.items = [{
		                xtype: 'form',
		                fieldDefaults : {
							labelSeparator : ':',
							labelWidth : 80,
							msgTarget : 'side',
							width : 300
						},
						bodyPadding : 5,
						frame : true,
		                items: [{
								xtype : 'selector',
								name : 'hosp_name',
								fieldLabel : '医院',
								hiddenName : 'hosp_code',
								store : Ext.create('XYDYOA.store.AgencyData'),
								allowBlank: false,
								blankText: '医院名不能为空',
		                	},{
		        				xtype : 'displayfield',
		        				name : 'store_type_name',
		        				colspan : 2,
		        				width : null,
		        				fieldStyle : 'padding-left:64px;color:blue;font-size:11px;'
		        			},{
								xtype : 'selector',
								fieldLabel : '项目名称',
								name:'prj_name',
								hiddenName : 'prj_code',
								store : Ext.create('XYDYOA.store.ProjectData')
							},  {

								xtype : 'combo',
								fieldLabel : '机器种类',
								name : 'machine_type',
								editable : false,
								store : Ext.create('XYDYOA.store.DictCAtfType'),
								displayField : 'name',
								queryMode : 'local',
								allowBlank : true,
								value : ''
								
							}, {
								xtype : 'textfield',
								fieldLabel : '机器数量',
								name : 'machine_qty',
								regex: /^\d+$/,
							}, {
							    xtype: "radiogroup",
							    fieldLabel: "订单类型",
							    vertical: false,
							    items: [
							        {
							            boxLabel: "首批",
							            name: "order_type",
							            inputValue: "0"
							        },{
							            boxLabel: "增订",
							            name: "order_type",
							            inputValue: "1",
							            checked: true
							        }
							    ],
							
							},{
								xtype : 'combo',
								fieldLabel : '药盒颜色',
								name : 'cas_code',
								editable : false,
								store : new Ext.data.SimpleStore({
											fields : ['code','name'],
											data : [ [ 'L', '蓝色药盒' ], [ 'Z', '棕色药盒' ]]
											}),
								displayField : 'name',
								valueField : 'code',
								queryMode : 'local',
								allowBlank : false,
								value:'L'
							}, {
								xtype : 'datefield',
								name : 'order_date',
								fieldLabel : '订单日期',
								format : 'Y-m-d H:i:s',
								editable : false,
								value:new Date()
							}, {
								xtype : 'textfield',
								fieldLabel : '药样数量',
								name : 'drug_sample',
								regex: /^\d+$/,
				                
							}, {
								xtype : 'selector',
								name : 'order_emp_name',
								fieldLabel : '工程师',
								hiddenName : 'order_emp',
								store : Ext.create('XYDYOA.store.EmployeeData'),
				                allowBlank: false,
								blankText: '工程师名不能为空',
							}, {
							    xtype: "radiogroup",
							    fieldLabel: "是否是付费药盒",
							  
							    vertical: false,
							    items: [
							        {
							            boxLabel: "是",
							            name: "whether_pay",
							            inputValue: "1"
							        },{
							            boxLabel: "否",
							            name: "whether_pay",
							            inputValue: "0",
							            checked: true
							        }
							    ],
							
							}, {
								xtype : 'datefield',
								fieldLabel : '预计发货日期',
								name : 'plan_ship_date',
								value : new Date(GetDateStr(7)),
								format : 'Y-m-d H:i:s'
							}, {
								xtype : 'datefield',
								name : 'drug_sample_date',
								fieldLabel : '药样提供日期',
								format : 'Y-m-d H:i:s',
								editable : false
							}, {
								xtype : 'textfield',
								fieldLabel : '备注',
								name : 'remark'
							},{
								xtype:'hidden',
								name:'form_emp',								
							},{
								xtype:'hidden',
								name:'store_type',								
							}]
            		}],
        this.buttons = [
            {
                text: '保存',
                action: 'save'
            },
            {
                text: '取消',
                scope: this,
                handler: this.close
            }
        ];

        this.callParent(arguments);
    }

});
function GetDateStr(AddDayCount) {
    var dd = new Date();
    dd.setDate(dd.getDate()+AddDayCount);//获取AddDayCount天前的日期
    dd.format = 'Y-m-d H:i:s';
	return dd;
}