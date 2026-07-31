/**
 * 设备整机订单编辑窗口
 */
Ext.define('XYDYOA.view.product.CPDeviceOrderEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.cpdeviceorderedit',
    width: 980,
    height: 620,
    modal: true,
    layout: 'border',
    title: '新建出库订单',

    items: [
        // 主表头部信息
        {
            region: 'north',
            height: 240,
            xtype: 'form',
            itemId: 'mainForm',
            frame: true,
            layout: 'column',
            defaults: {
                labelWidth: 85,
                margin: '5 10',
                width: 290
            },
            items: [{
                xtype: 'textfield',
                name: 'order_no',
                fieldLabel: '订单号',
                readOnly: true,
                value: '自动生成'
            }, {
                xtype: 'combobox',
                name: 'product_code',
                fieldLabel: '产品型号',
                store: Ext.create('Ext.data.Store', {
                    fields: ['code', 'name'],
                    data: [
                        ['ITB-4-001', '智能高拍仪'],
                        ['ITB-4-002', '智能扫描仪'],
                        ['ITB-4-003', '智能摄像头']
                    ]
                }),
                valueField: 'code',
                displayField: 'name',
                editable: false,
                listeners: {
                    select: function(cbo,rec){
                        cbo.up('form').findField('product_name').setValue(rec[0].get('name'));
                    }
                }
            }, {
                xtype: 'textfield',
                name: 'product_name',
                fieldLabel: '产品名称',
                readOnly: true
            }, {
                xtype: 'textfield',
                name: 'product_spec',
                fieldLabel: '产品规格'
            }, {
                xtype: 'numberfield',
                name: 'order_qty',
                fieldLabel: '出库数量',
                minValue: 1,
                value: 1
            }, {
                xtype: 'textfield',
                name: 'project_name',
                fieldLabel: '项目名称'
            }, {
                xtype: 'textfield',
                name: 'dept_name',
                fieldLabel: '领用部门'
            }, {
                xtype: 'textfield',
                name: 'receiver',
                fieldLabel: '申请人'
            }, {
                xtype: 'datetimefield',
                name: 'receiver_time',
                fieldLabel: '申请时间',
                format: 'Y-m-d H:i:s',
                value: new Date()
            }, {
                xtype: 'textarea',
                name: 'remark',
                fieldLabel: '出库说明',
                width: 590,
                height: 45,
                colspan: 2
            }, {
                name: 'order_id',
                hidden: true
            }, {
                name: 'confirm_flag',
                hidden: true
            }]
        },
        // 明细表格
        {
            region: 'center',
            xtype: 'grid',
            itemId: 'detailGrid',
            title: '物料明细清单',
            store: Ext.create('Ext.data.Store', {
                fields: ['item_id','part_id','part_code','part_name','part_spec','unit','out_qty','part_sn','remark']
            }),
            tbar: [{
                text: '添加物料',
                iconCls: 'add',
                action: 'addDetailRow'
            },{
                text: '删除行',
                iconCls: 'delete1',
                action: 'delDetailRow'
            },{
                text: '清空明细',
                iconCls: 'remove',
                action: 'clearDetail'
            },'->',{
                text: '从BOM加载整机物料',
                iconCls: 'load',
                action: 'loadBom'
            }],
            columns: [{
                header: "序号",
                xtype: 'rownumberer',
                width: 45,
                align: 'center'
            },{
                header: "物料图号",
                dataIndex: 'part_code',
                align: 'center',
                flex: 1.4
            },{
                header: "物料名称",
                dataIndex: 'part_name',
                align: 'center',
                flex: 1.8
            },{
                header: "物料规格",
                dataIndex: 'part_spec',
                align: 'center',
                flex: 1.4
            },{
                header: "单位",
                dataIndex: 'unit',
                align: 'center',
                flex: 0.7
            },{
                header: "出库数量",
                dataIndex: 'out_qty',
                align: 'center',
                flex: 0.9,
                editor: {xtype:'numberfield',minValue:0.01,allowBlank:false},
                renderer:function(v){return '<b>'+v+'</b>';}
            },{
                header: "序列号",
                dataIndex: 'part_sn',
                align: 'center',
                flex: 1.2
            },{
                header: "备注",
                dataIndex: 'remark',
                align: 'center',
                flex: 1.2
            }],
            plugins: [{ptype:'cellediting',clicksToEdit:2}]
        }
    ],

    buttons: [{
        text: '保存订单',
        action: 'saveDeviceOrder'
    },{
        text: '取消',
        handler: function(btn){btn.up('window').close();}
    }]
});