/**
 * 设备整机订单列表
 */
Ext.define('XYDYOA.view.product.CPDeviceOrderList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.cpdeviceorderlist',
    region: 'center',
    columnLines: true,
    frame: true,
    store: 'CPDeviceOrder',
    buffered: false,
    tbar: [{
        xtype: 'buttongroup',
        columns: 10,
        floatable: true,
        defaults: {
            scale: 'small',
            labelAlign: 'right',
            width: 100
        },
        items: [{
            xtype: 'button',
            text: '刷新',
            iconCls: 'refresh',
            action: 'refreshDeviceOrder'
        }, {
            xtype: 'button',
            text: '新增订单',
            iconCls: 'add',
            action: 'addDeviceOrder'
        }, {
            xtype: 'button',
            text: '修改订单',
            iconCls: 'edit',
            action: 'updateDeviceOrder'
        }, {
            xtype: 'button',
            text: '删除订单',
            iconCls: 'delete1',
            action: 'delDeviceOrder'
        }, {
            xtype: 'button',
            text: '审核订单',
            iconCls: 'key',
            action: 'confirmDeviceOrder'
        }, {
            xtype: 'button',
            text: '',
            action: ''
        }, {
            xtype: 'button',
            text: '',
            action: ''
        }, {
            xtype: 'button',
            text: '',
            action: ''
        }, {
            xtype: 'textfield',
            name: 'order_no',
            fieldLabel: '订单号',
            labelWidth: 65,
            width: 180
        }, {
            xtype: 'textfield',
            name: 'product_name',
            fieldLabel: '产品名称',
            labelWidth: 65,
            width: 180
        }, {
            xtype: 'combo',
            fieldLabel: '出库类型',
            name: 'out_type',
            editable: false,
            store: Ext.create('Ext.data.Store', {
                fields: ['code', 'name'],
                data: [
                    ['', '全部'],
                    ['bom', '整机装配领用'],
                    ['single', '零散配件领用']
                ]
            }),
            displayField: 'name',
            valueField: 'code',
            queryMode: 'local',
            allowBlank: true,
            labelWidth: 65,
            width: 140,
            value: ''
        }, {
            xtype: 'combo',
            fieldLabel: '审核状态',
            name: 'confirm_flag',
            editable: false,
            store: Ext.create('Ext.data.Store', {
                fields: ['code', 'name'],
                data: [
                    ['', '全部'],
                    ['0', '未审核'],
                    ['1', '已审核']
                ]
            }),
            displayField: 'name',
            valueField: 'code',
            queryMode: 'local',
            allowBlank: true,
            labelWidth: 65,
            width: 125,
            value: ''
        }, {
            xtype: 'button',
            text: '查询',
            iconCls: 'query',
            action: 'queryDeviceOrder'
        }, {
            xtype: 'button',
            text: '重置',
            iconCls: 'reset',
            action: 'resetDeviceOrder'
        }]
    }],
    selType: 'checkboxmodel',
    bbar: [{
        xtype: 'pagingtoolbar',
        store: 'CPDeviceOrder',
        displayInfo: true
    }],
    selModel: {
        injectCheckbox: 0,
        mode: "MULTI",
        checkOnly: false
    },
    // 双击查看明细
    listeners: {
        itemdblclick: function(grid, record) {
            var orderId = record.get('order_id');
            var orderNo = record.get('order_no');
            
            var win = Ext.create('Ext.window.Window', {
                title: '订单明细 - ' + orderNo,
                width: 880,
                height: 450,
                modal: true,
                layout: 'fit',
                items: [{
                    xtype: 'grid',
                    store: Ext.create('XYDYOA.store.CPDeviceOrderDetail'),
                    columnLines: true,
                    frame: true,
                    columns: [{
                        header: '物料型号(零件图号)',
                        dataIndex: 'part_code',
                        align: 'center',
                        flex: 1.5
                    }, {
                        header: '物料名称',
                        dataIndex: 'part_name',
                        align: 'center',
                        flex: 2
                    }, {
                        header: '物料规格',
                        dataIndex: 'part_spec',
                        align: 'center',
                        flex: 1.5
                    }, {
                        header: '单位',
                        dataIndex: 'unit',
                        align: 'center',
                        flex: 0.8
                    }, {
                        header: '数量',
                        dataIndex: 'out_qty',
                        align: 'center',
                        flex: 1,
                        renderer: function(value) {
                            return "<span style='font-weight:bold;'>" + value + "</span>";
                        }
                    }, {
                        header: '产品序列号',
                        dataIndex: 'part_sn',
                        align: 'center',
                        flex: 1.5
                    }, {
                        header: '备注',
                        dataIndex: 'remark',
                        align: 'center',
                        flex: 1.8
                    }],
                    bbar: [{
                        xtype: 'pagingtoolbar',
                        store: 'CPDeviceOrderDetail',
                        displayInfo: true
                    }]
                }],
                buttons: [{
                    text: '关闭',
                    handler: function() {
                        win.close();
                    }
                }]
            });
            
            var detailStore = win.down('grid').getStore();
            detailStore.load({
                params: {
                    jsonString: Ext.encode({
                        order_id: orderId
                    })
                }
            });
            
            win.show();
        }
    },
    initComponent: function() {
        this.columns = [{
            header: "订单ID",
            dataIndex: 'order_id',
            align: 'left',
            hidden: true
        }, {
            header: "订单号",
            dataIndex: 'order_no',
            align: 'center',
            flex: 1.4,
            renderer: function(value) {
                if (value != null)
                    return "<span style='font-size:12px;font-weight:bold;color:#0066CC;'>" + value + "</span>";
            }
        }, {
            header: "出库类型",
            dataIndex: 'out_type',
            align: 'center',
            flex: 1,
            renderer: function(value) {
                if(value === 'bom') return '整机装配领用';
                if(value === 'single') return '零散配件领用';
                return '';
            }
        }, {
            header: "产品型号(编码)",
            dataIndex: 'product_code',
            align: 'center',
            flex: 1.2
        }, {
            header: "产品名称",
            dataIndex: 'product_name',
            align: 'center',
            flex: 1.6
        }, {
            header: "产品规格",
            dataIndex: 'product_spec',
            align: 'center',
            flex: 1.3
        }, {
            header: "申请人",
            dataIndex: 'receiver',
            align: 'center',
            flex: 1
        }, {
            header: "申请时间",
            dataIndex: 'receiver_time',
            align: 'center',
            flex: 1.4,
            renderer: function(value) {
                if (value != null) {
                    return Ext.Date.format(new Date(value), "Y-m-d H:i");
                }
                return '';
            }
        }, {
            header: "出库人",
            dataIndex: 'out_user',
            align: 'center',
            flex: 1
        }, {
            header: "出库地点",
            dataIndex: 'out_location',
            align: 'center',
            flex: 1
        }, {
            header: "出库时间",
            dataIndex: 'out_time',
            align: 'center',
            flex: 1.4,
            renderer: function(value) {
                if (value != null) {
                    return Ext.Date.format(new Date(value), "Y-m-d H:i");
                }
                return '';
            }
        }, {
            header: "项目名称",
            dataIndex: 'project_name',
            align: 'center',
            flex: 1.3
        }, {
            header: "审核状态",
            dataIndex: 'confirm_flag',
            align: 'center',
            flex: 0.9,
            renderer: function(value) {
                if (value == '0') {
                    return "<span style='color:red;font-weight:bold;'>未审核</span>";
                } else if (value == '1') {
                    return "<span style='color:green;font-weight:bold;'>已审核</span>";
                }
                return value;
            }
        }, {
            header: "审核人",
            dataIndex: 'confirm_emp',
            align: 'center',
            flex: 1
        }, {
            header: "出库说明",
            dataIndex: 'remark',
            align: 'center',
            flex: 1.6
        }, {
            header: "创建时间",
            dataIndex: 'create_time',
            align: 'center',
            flex: 1.4,
            hidden: true,
            renderer: function(value) {
                if (value != null) {
                    return Ext.Date.format(new Date(value), "Y-m-d H:i");
                }
                return '';
            }
        }];
        this.callParent(arguments);
    }
});