Ext.define('XYDYOA.view.product.DictCPBomList', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.dictcpbomlist',
    region: 'center',
    columnLines: true,
    height: 380,
    frame: true,
    store: 'CPBom',
    tbar: [
        { xtype: 'button', text: '刷新页面', action: 'refresh' },
        '-',
        { xtype: 'button', text: '新增BOM', action: 'add' },
        '-',
        { xtype: 'button', text: '修改BOM', action: 'update' },
        '-',
        { xtype: 'button', text: '删除BOM', action: 'del' },
        '-',
        { xtype: 'button', text: '导入BOM', action: 'import' }
    ],
    dockedItems: [{
        xtype: 'toolbar',
        dock: 'top',
        items: ['->', {
            xtype: 'form',
            frame: true,
            layout:{type:'table',columns:4},
            defaults:{width:200,labelWidth:100},
            items:[
                {xtype:'textfield',name:'product_code',fieldLabel:'产品编码'},
                {xtype:'textfield',name:'product_name',fieldLabel:'产品名称'},
                {xtype:'textfield',name:'part_code',fieldLabel:'零件图号'},
                {xtype:'textfield',name:'bom_version',fieldLabel:'BOM版本'}
            ]
        },{xtype:'button',text:'查询',action:'query',width:60},
        {xtype:'button',text:'重置',action:'reset',width:60},'->']
    }],
    selModel:{selType:'checkboxmodel'},
    bbar:[{xtype:'pagingtoolbar',store:'CPBom',displayInfo:true}],
    initComponent:function(){
        this.columns=[
            {header:'BOM主键',align:'center',flex:1,dataIndex:'bom_id'},
            {header:'产品编码',align:'center',flex:2,dataIndex:'product_code'},
            {header:'产品名称',align:'center',flex:2,dataIndex:'product_name'},
            {header:'零件ID',align:'center',flex:1,dataIndex:'part_id'},
            {header:'零件图号',align:'center',flex:2,dataIndex:'part_code'},
            {header:'零件名称',align:'center',flex:2,dataIndex:'part_name'},
            {header:'零件规格',align:'center',flex:2,dataIndex:'part_spec'},
            {header:'单台用量',align:'center',flex:1,dataIndex:'need_qty'},
            {header:'BOM版本',align:'center',flex:1,dataIndex:'bom_version'},
            {header:'创建时间',align:'center',flex:2,dataIndex:'create_time'},
            {header:'备注',align:'center',flex:2,dataIndex:'remark'}
        ];
        this.callParent();
    }
});