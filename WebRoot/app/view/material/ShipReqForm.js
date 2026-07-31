Ext.define('XYDYOA.view.material.ShipReqForm', {
    extend: 'Ext.form.Panel',
    alias : 'widget.shipreqform',
    region : 'east',
	width : '25%',
	frame :true,
    initComponent : function() {
		this.items = [{
						xtype : 'displayfield',
						fieldLabel : '买方',
						name : 'agency_name'
					},{
						xtype : 'displayfield',
						fieldLabel : '最终用户',
						name : 'final_agency'
					},{
						xtype : 'displayfield',
						fieldLabel : '货运地址',
						name : 'address'
					},{
						xtype : 'displayfield',
						fieldLabel : '联系人',
						name : 'relationship'
					},{
						xtype : 'displayfield',
						fieldLabel : '电话',
						name : 'tel'
					},{
						xtype : 'displayfield',
						fieldLabel : '出库时间',
						name : 'ship_time'
					},{
						xtype : 'displayfield',
						fieldLabel : '发货注意事项',
						name : 'memo'
					},{
						xtype : 'displayfield',
						fieldLabel : '物流信息',
						name : 'feed_back'
					},{
						xtype : 'displayfield',
						fieldLabel : '模板文件',
						name : 'attachment'
					},{
						xtype : 'displayfield',
						fieldLabel : '单号',
						name : 'ship_no'
					},{
						xtype : 'displayfield',
						fieldLabel : '主键',
						name : 'ship_id'
					}];
        this.callParent(arguments);
    }
});