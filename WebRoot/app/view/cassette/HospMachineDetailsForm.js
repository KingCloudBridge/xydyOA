Ext.define('XYDYOA.view.cassette.HospMachineDetailsForm',{
	extend: 'Ext.form.Panel',
	alias: 'widget.hospmachinedetailsform',
	region: 'north',
	
	layout: {type: 'table', columns: 4},
  	frame: true,
  	initComponent: function() {
	  	this.items = [{
		  		xtype : 'displayfield',
				name : 'agency_name',
				fieldLabel : '医院名称',
				labelWidth : 80,
				width : 275
			}, {
				xtype : 'displayfield',
				name : 'cas_code',
				fieldLabel : '设备型号',
				labelWidth : 80,
				width : 275
			}, {
				xtype : 'displayfield',
				name : 'machine_type',
				fieldLabel : '机器类型',
				labelWidth : 80,
				width : 275
			},{
				xtype : 'displayfield',
				name : 'first_ship_date',
				fieldLabel : '药盒首次发货时间',
				labelWidth : 120,
				width : 335
			}, {
				xtype : 'displayfield',
				name : 'name',
				fieldLabel : '项目类型',
				labelWidth : 80,
				width : 275
			}, {
				xtype : 'displayfield',
				name : 'agency_code',
				fieldLabel : '经销商代码',
				labelWidth : 80,
				width : 275
			}, {
				xtype : 'displayfield',
				name : 'machine_qty',
				fieldLabel : '机器数量',
				labelWidth : 80,
				width : 275
			}, {
				xtype : 'displayfield',
				name : 'last_ship_date',
				fieldLabel : '药盒最后发货时间',
				labelWidth : 120,
				width : 335
			}];
	  	this.callParent(arguments);
  	}
})