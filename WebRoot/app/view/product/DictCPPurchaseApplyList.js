Ext.define('XYDYOA.view.product.DictCPPurchaseApplyList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.dictcppurchaseapplylist',
    region: 'center',
    columnLines: true,
    frame: true,
    store: 'CPPurchaseApply',
    
    // 1. 操作工具栏
    tbar: [
        {text: '新增申请', iconCls: 'add', action: 'addPurchaseApply'},
        '-',
        {text: '修改', iconCls: 'edit', action: 'editPurchaseApply'},
        '-',
        {text: '删除', iconCls: 'delete1', action: 'delPurchaseApply'},
        '-',
        {text: '审核', iconCls: 'approve', action: 'approvePurchaseApply'},
        '-',
        {text: '刷新', iconCls: 'refresh', action: 'refreshPurchaseApply'}
    ],
    
    // 2. 查询区域美化
    dockedItems: [{
        xtype: 'form',
        dock: 'top',
        itemId: 'searchForm',
        frame: true,
        bodyPadding: '10 15',
        border: false,
        layout: {
            type: 'hbox',
            align: 'middle'
        },
        defaults: {
            xtype: 'textfield',
            labelWidth: 80,
            margin: '0 10 0 0'
        },
        items: [
            {
                name: 'apply_no', 
                fieldLabel: '申请单号', 
                width: 180
            },
            {
                name: 'project_name', 
                fieldLabel: '项目名称', 
                width: 180
            },
            // 申请时间区间
            {
                xtype: 'datefield',
                name: 'start_date',
                fieldLabel: '申请时间',
                format: 'Y-m-d',
                submitFormat: 'Y-m-d',
                width: 180,
                margin: '0 0 0 0'
            },
            {
                xtype: 'datefield',
                name: 'end_date',
                fieldLabel: '至',
                format: 'Y-m-d',
                submitFormat: 'Y-m-d',
                width: 150,
                labelWidth: 20 
            },
            // 按钮组
            {
                xtype: 'button',
                text: '查询',
                iconCls: 'search',
                action: 'queryPurchaseApply',
                width: 70,
                margin: '0 5 0 15' 
            },
            {
                xtype: 'button',
                text: '重置',
                iconCls: 'remove',
                action: 'resetPurchaseApply',
                width: 70
            }
        ]
    }],
    
    selModel: {selType: 'checkboxmodel'},
    bbar: [{xtype: 'pagingtoolbar', store: 'CPPurchaseApply', displayInfo: true}],
    
    initComponent: function() {
        var me = this;
        
        me.columns = [
            {header: 'ID', dataIndex: 'apply_id', flex: 1, align: 'center', hidden: true},
            {header: '申请单号', dataIndex: 'apply_no', flex: 2, align: 'center'},
            {header: '项目名称', dataIndex: 'project_name', flex: 2, align: 'center'},
            {header: '申请人', dataIndex: 'apply_emp_name', flex: 1.5, align: 'center'},
            {header: '申请日期', dataIndex: 'apply_date', flex: 1.5, align: 'center'},
            {header: '审核人', dataIndex: 'approve_emp_name', flex: 1.5, align: 'center'},
            {header: '审核时间', dataIndex: 'approve_time', flex: 1.8, align: 'center', xtype: 'datecolumn', format: 'Y-m-d H:i:s'},
            {header: '打款人', dataIndex: 'pay_emp_name', flex: 1.5, align: 'center'},
            {header: '打款时间', dataIndex: 'pay_time', flex: 1.8, align: 'center', xtype: 'datecolumn', format: 'Y-m-d H:i:s'},
            {
                header: '单据状态',
                dataIndex: 'apply_status',
                flex: 1.2,
                align: 'center',
                renderer: function(v) {
                    var map = {
                        0: '<span style="color:#FF8C00; font-weight:bold;">待审批</span>',
                        1: '<span style="color:#228B22; font-weight:bold;">审批通过</span>',
                        2: '<span style="color:#DC143C; font-weight:bold;">驳回</span>',
                        3: '<span style="color:#4169E1; font-weight:bold;">已打款</span>'
                    };
                    return map[v] || v;
                }
            },
            {header: '备注', dataIndex: 'remark', flex: 2, align: 'center'}
        ];
        
        me.callParent(arguments);
    }
});