Ext.define('XYDYOA.view.product.DictCPPurchaseApplyEdit', {
    extend: 'Ext.window.Window',
    alias: 'widget.dictcppurchaseapplyedit',
    width: 1050,
    height: 720,
    modal: true,
    layout: 'border',
    title: '采购申请单',
    operType: 'add',

    listeners: {
        afterrender: function(win) {
            var form = win.down('#mainForm').getForm();
            var fields = form.getFields();
            
            // 获取 attachment_url 的值
            var attachmentUrlField = form.findField('attachment_url');
            var attachmentUrl = attachmentUrlField ? attachmentUrlField.getValue() : null;
            
            // 如果路径存在，添加项目路径前缀
            if (attachmentUrl && attachmentUrl != '') {
                if (attachmentUrl.indexOf('/upload/') === 0) {
                    attachmentUrl = '/xydyOA' + attachmentUrl;
                    attachmentUrlField.setValue(attachmentUrl);
                } else if (attachmentUrl.indexOf('upload/') === 0) {
                    attachmentUrl = '/xydyOA/' + attachmentUrl;
                    attachmentUrlField.setValue(attachmentUrl);
                }
            }
            
            fields.each(function(field) {
                if (win.operType === 'add') {
                    if (field.getName() !== 'apply_no') {
                        field.setReadOnly(false);
                    }
                    if (['approve_emp_name', 'pay_emp_name', 'approve_time', 'pay_time', 'create_time', 'update_time'].indexOf(field.getName()) > -1) {
                        field.setValue('');
                        field.setReadOnly(true);
                    }
                }
                if (win.operType === 'edit') {
                    if (['apply_no', 'approve_emp_name', 'pay_emp_name', 'approve_time', 'pay_time', 'create_time', 'update_time', 'apply_status'].indexOf(field.getName()) > -1) {
                        field.setReadOnly(true);
                    }
                }
            });
            
            // 根据 attachment_url 是否有值来控制浏览按钮的显示
            var previewBtn = win.down('#previewBtn');
            if (previewBtn) {
                if (attachmentUrl && attachmentUrl != '') {
                    previewBtn.show();
                } else {
                    previewBtn.hide();
                }
            }
        }
    },

    items: [{
        region: 'north',
        height: 280,
        xtype: 'form',
        frame: true,
        itemId: 'mainForm',
        defaults: {
            xtype: 'textfield',
            labelWidth: 85,
            width: 280,
            margin: '5 8'
        },
        layout: { type: 'table', columns: 3 },
        items: [{
            name: 'apply_id',
            hidden: true
        }, {
            name: 'apply_no',
            fieldLabel: '申请单号',
            readOnly: true,
            value: '自动生成'
        }, {
            name: 'project_name',
            fieldLabel: '项目名称'
        }, {
            name: 'project_model',
            fieldLabel: '项目型号'
        }, {
            name: 'project_qty',
            fieldLabel: '项目数量',
            xtype: 'numberfield',
            minValue: 1,
            value: 1
        }, {
            name: 'contract_type',
            fieldLabel: '合同类型',
            xtype: 'combobox',
            store: Ext.create('Ext.data.Store', {
                fields: ['v', 't'],
                data: [
                    { v: '', t: '请选择' },
                    { v: 1, t: '合同' },
                    { v: 2, t: '非合同' }
                ]
            }),
            valueField: 'v',
            displayField: 't',
            editable: false,
            queryMode: 'local',
            value:1
        }, {
            name: 'pay_type',
            fieldLabel: '打款类型',
            xtype: 'combobox',
            store: Ext.create('Ext.data.Store', {
                fields: ['v', 't'],
                data: [
                    { v: '', t: '请选择' },
                    { v: 1, t: '公司打款' },
                    { v: 2, t: '个人垫付' }
                ]
            }),
            valueField: 'v',
            displayField: 't',
            editable: false,
            queryMode: 'local',
            value: 1  // 默认选中第一个
        }, {
            name: 'apply_emp_name',
            fieldLabel: '申请人',
            allowBlank: false,
            value: Ext.util.Cookies.get('empName') || ''
        }, {
            name: 'apply_date',
            fieldLabel: '申请日期',
            xtype: 'datefield',
            format: 'Y-m-d',
            allowBlank: false,
            value: new Date()
        }, {
            name: 'apply_status',
            fieldLabel: '单据状态',
            xtype: 'combobox',
            store: Ext.create('Ext.data.Store', {
                fields: ['v', 't'],
                data: [
                    { v: 0, t: '待审批' },
                    { v: 1, t: '审批通过' },
                    { v: 2, t: '已打款' }
                ]
            }),
            valueField: 'v',
            displayField: 't',
            editable: false,
            queryMode: 'local',
            value: 0  // 默认选中第一个
        }, {
            name: 'approve_emp_name',
            fieldLabel: '审批人',
            readOnly: true,
            hidden: true
        }, {
            name: 'approve_time',
            fieldLabel: '审批时间',
            xtype: 'datefield',
            format: 'Y-m-d H:i:s',
            readOnly: true,
            hidden: true
        }, {
            name: 'pay_emp_name',
            fieldLabel: '打款人',
            readOnly: true,
            hidden: true
        }, {
            name: 'pay_time',
            fieldLabel: '打款时间',
            xtype: 'datefield',
            format: 'Y-m-d H:i:s',
            readOnly: true,
            hidden: true
        },{
            xtype: 'fieldcontainer',
            fieldLabel: '附件上传',
            labelWidth: 85,
            colspan: 3,
            width: 560,
            margin: '5 8',
            layout: 'hbox',
            items: [{
                xtype: 'filefield',
                name: 'attachment',
                buttonText: '选择文件',
                emptyText: '请选择附件',
                flex: 1,
                allowBlank: true,
                buttonConfig: {
                    iconCls: 'upload'
                },
                listeners: {
                    change: function(field, value) {
                        if (value) {
                            var fileName = value.replace(/^.*[\\\/]/, '');
                            field.setRawValue(fileName);
                            var win = field.up('window');
                            var previewBtn = win.down('#previewBtn');
                            if (previewBtn) {
                                previewBtn.hide();
                            }
                        }
                    }
                }
            }, {
                xtype: 'button',
                itemId: 'previewBtn',
                text: '查看附件',
                iconCls: 'preview',
                hidden: true,
                width: 80,
                margin: '0 0 0 10',
                handler: function() {
                    var win = this.up('window');
                    var form = win.down('#mainForm').getForm();
                    var url = form.findField('attachment_url').getValue();
                    if (url) {
                        window.open(url, '_blank');
                    }
                }
            }]
        }, {
            name: 'remark',
            fieldLabel: '备注',
            colspan: 3,
            width: 860,
            xtype: 'textarea',
            height: 55
        }, {
            name: 'apply_emp_id',
            hidden: true,
            value: Ext.util.Cookies.get('empSn') || ''
        }, {
            name: 'approve_emp_id',
            hidden: true
        }, {
            name: 'pay_emp_id',
            hidden: true
        }, {
            name: 'create_time',
            hidden: true
        }, {
            name: 'update_time',
            hidden: true
        },{
            name: 'attachment_url',
            hidden: true
        }]
    }, {
        region: 'center',
        margin: '10 0 0 0',
        xtype: 'grid',
        itemId: 'detailGrid',
        title: '采购物料明细',
        store: Ext.create('XYDYOA.store.CPPurchaseApplyDetail'),
        tbar: [{
            text: '添加物料',
            iconCls: 'add',
            action: 'addDetailRow'
        }, {
            text: '删除行',
            iconCls: 'delete1',
            action: 'delDetailRow'
        }, '->', {
            text: '从BOM加载',
            iconCls: 'load',
            action: 'loadBomToPurchase',
            hidden: true
        }],
        columns: [{
            header: "序号",
            xtype: 'rownumberer',
            width: 45,
            align: 'center'
        }, {
            header: '物料名称',
            dataIndex: 'part_name',
            flex: 2,
            editor: { xtype: 'textfield' }
        }, {
            header: '规格',
            dataIndex: 'part_spec',
            flex: 1.5,
            editor: { xtype: 'textfield' }
        }, {
            header: '型号',
            dataIndex: 'part_model',
            flex: 1.5,
            editor: { xtype: 'textfield' }
        }, {
            header: '单位',
            dataIndex: 'unit',
            flex: 0.8,
            editor: { xtype: 'textfield' }
        }, {
            header: '申请数量',
            dataIndex: 'qty',
            flex: 1,
            editor: { xtype: 'numberfield', minValue: 0.01 }
        }, {
            header: '单价',
            dataIndex: 'unit_price',
            flex: 1,
            editor: { xtype: 'numberfield', minValue: 0 }
        }, {
            header: '总价',
            dataIndex: 'total_price',
            flex: 1,
            editor: { xtype: 'numberfield', readOnly: true }
        }, {
            header: '供应商名称',
            dataIndex: 'supplier_name',
            flex: 1.5,
            editor: { xtype: 'textfield' }
        }, {
            header: '供应商联系方式',
            dataIndex: 'supplier_contact',
            flex: 1.5,
            editor: { xtype: 'textfield' }
        }, {
            header: '采购链接',
            dataIndex: 'purchase_link',
            flex: 2,
            editor: { xtype: 'textfield' }
        }, {
            header: '行备注',
            dataIndex: 'remark',
            flex: 2,
            editor: { xtype: 'textfield' }
        }],
        plugins: [Ext.create('Ext.grid.plugin.CellEditing', { clicksToEdit: 1 })]
    }],

    buttons: [{
        text: '保存',
        iconCls: 'save',
        action: 'savePurchaseApply'
    }, {
        text: '取消',
        handler: function(btn) {
            btn.up('window').close();
        }
    }]
});