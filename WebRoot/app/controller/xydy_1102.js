Ext.define('XYDYOA.controller.xydy_1102', {
    extend : 'Ext.app.Controller',
    views : ['product.DictCPBomList',
             'product.DictCPBomEdit'],
    stores : ['CPBom','CPPart'],
    models : ['CPBom','CPPart'],
    requires: [],
    refs : [{
        ref : "dictCPBomList",
        selector : "dictcpbomlist"
    },
    {
        ref: 'dictCPBomEdit',
        selector: 'dictcpbomedit'
    }],
    init : function(currModulePage) {
        var me = this;
        currModulePage.add(Ext.widget('dictcpbomlist'));

        me.getDictCPBomList().down('button[action=refresh]').on('click', me.refresh, me);
        me.getDictCPBomList().down('button[action=query]').on('click', me.query, me);
        me.getDictCPBomList().down('button[action=reset]').on('click', me.reset, me);

        // 添加、修改、删除 按钮监听
        me.getDictCPBomList().down('button[action=add]').on('click', me.add, me);
        me.getDictCPBomList().down('button[action=update]').on('click', me.update, me);
        me.getDictCPBomList().down('button[action=del]').on('click', me.del, me);
        me.getDictCPBomList().down('button[action=import]').on('click', me.importBom, me);


        this.control({
            // 保存按钮
            'dictcpbomedit button[action=save]': {
                click: me.save
            },
            // 【新增】监听编辑窗口中下方零件列表的选中事件
            'dictcpbomedit #partListGrid': {
                select: me.onPartSelect
            },
            // 【新增】查询零件按钮
            'dictcpbomedit button[action=queryPart]': { click: me.queryPart },
            // 【新增】清除过滤按钮
            'dictcpbomedit button[action=clearPartFilter]': { click: me.clearPartFilter }
        });
    },

    query: function (button) {
        var me = this;
        var form = me.getDictCPBomList().down('form').getForm();
        var values = form.getValues();

        me.getCPBomStore().load({
            params: {
                jsonString: Ext.JSON.encode(values)
            }
        });
    },

    reset: function (button) {
        var me = this;
        me.getDictCPBomList().down('form').getForm().reset();
        me.refresh();
    },

    refresh: function (button) {
        var me = this;
        me.getDictCPBomList().down('form').getForm().reset();
        me.getCPBomStore().load();
    },

    // ====================== 【添加BOM】打开窗口 ======================
    add : function(button) {
        var me = this;
        var win = Ext.create('XYDYOA.view.product.DictCPBomEdit');
        win.setTitle('添加BOM信息');
        win.saveOrUpdate = 'add';
        win.show();
    },

    // ====================== 【修改BOM】 ======================
    update : function(button) {
        var me = this;
        var grid = me.getDictCPBomList();
        var records = grid.getSelectionModel().getSelection();

        if(records.length != 1){
            Ext.Msg.alert('提示','请选择一条记录进行修改！');
            return;
        }

        var win = Ext.create('XYDYOA.view.product.DictCPBomEdit');
        win.setTitle('修改BOM信息');
        win.saveOrUpdate = 'update';
        win.down('form').loadRecord(records[0]);
        win.show();
    },

    // ====================== 【删除BOM】 ======================
    del : function(button) {
        var me = this;
        var grid = me.getDictCPBomList();
        var records = grid.getSelectionModel().getSelection();

        if(records.length == 0){
            Ext.Msg.alert('提示','请至少选择一条记录！');
            return;
        }

        Ext.Msg.confirm('提示','确定要删除选中的记录吗？',function(btn){
            if(btn == 'yes'){
                var bomId = records[0].get("bom_id");
                
                Ext.Ajax.request({
                    url: 'product/delCPBomAction.action',
                    method: 'POST',
                    params: {
                        "cpBom.bom_id": bomId
                    },
                    success: function(response){
                        var result = Ext.decode(response.responseText);
                        if(result.success){
                            Ext.Msg.alert('提示','删除成功！');
                            me.getDictCPBomList().getStore().load();
                        }else{
                            Ext.Msg.alert('提示','删除失败！');
                        }
                    },
                    failure: function(){
                        Ext.Msg.alert('提示','网络异常！');
                    }
                });
            }
        });
    },

    // ====================== 【保存BOM】 ======================
    save : function(button) {
        var me = this;
        var win = button.up('window');
        var form = win.down('form').getForm();
        var store = me.getCPBomStore();

        if (!form.isValid()) {
            Ext.Msg.alert('提示', '请填写必填项！');
            return;
        }

        var values = form.getValues();

        Ext.Ajax.request({
            url: 'product/saveCPBomAction.action',
            method: 'POST',
            params: {
                jsonString: Ext.encode(values)
            },
            success: function (response) {
                var result = Ext.decode(response.responseText);
                if (result.success) {
                    Ext.Msg.alert('提示', '保存成功！');
                    win.close();
                    me.getCPBomStore().load();
                } else {
                    Ext.Msg.alert('提示', result.msg || '保存失败！');
                }
            },
            failure: function () {
                Ext.Msg.alert('提示', '网络异常，保存失败！');
            }
        });
    },
    importBom: function(button) {
        var me = this;
        Ext.create('Ext.window.Window', {
            title: 'Excel导入BOM',
            width: 450,
            height: 180,
            modal: true,
            layout: 'fit',
            items: [{
                xtype: 'form',
                frame: true,
                fileUpload: true,   // ✅ 必须加这个！
                bodyPadding: 10,
                items: [{
                    xtype: 'filefield',
                    name: 'importFile',  // ✅ 必须和后端 name 一样
                    fieldLabel: '选择Excel',
                    labelWidth: 80,
                    anchor: '100%',
                    allowBlank: false,
                    buttonText: '浏览...'
                }]
            }],
            buttons: [{
                text: '开始导入',
                handler: function(btn) {
                    var form = btn.up('window').down('form').getForm();
                    if (form.isValid()) {
                        form.submit({
                            url: 'product/importCPBomAction.action',
                            waitMsg: '正在导入...',
                            success: function(form, action) {
                                Ext.Msg.alert('成功', '导入完成');
                                me.getCPBomStore().load();
                                btn.up('window').close();
                            },
                            failure: function(form, action) {
                                Ext.Msg.alert('失败', action.result ? action.result.msg : '导入失败');
                            }
                        });
                    }
                }
            }, {
                text: '取消',
                handler: function(btn) { btn.up('window').close(); }
            }]
        }).show();
    },
 // ====================== 【子表联动父表】点击零件列表 ======================
    onPartSelect: function(grid, record, index, eOpts) {
        var me = this;
        // 获取编辑窗口
        var win = me.getDictCPBomEdit(); 
        // 获取上方的表单
        var form = win.down('#mainForm').getForm(); 
        
        // 将当前选中的零件记录加载到表单中
        // 注意：record 中的字段名需要与表单中的 name 属性对应
        form.loadRecord(record); 
        
        // 可选：可以在这里清空一些不需要带过来的字段，或者设置某些字段只读
        // form.findField('part_id').setReadOnly(true); 
    },
 // ====================== 【查询零件】模糊过滤 ======================
    queryPart: function(button) {
        var me = this;
        var win = me.getDictCPBomEdit();
        var searchField = win.down('#partSearchField');
        var keyword = searchField.getValue();
        var grid = win.down('#partListGrid');
        var store = grid.getStore();

        // 先清除之前的过滤条件
        store.clearFilter(); 

        // 如果输入了关键字，则进行模糊过滤
        if (keyword && Ext.String.trim(keyword) !== '') {
            store.filterBy(function(record) {
                var partCode = record.get('part_code') || '';
                var partName = record.get('part_name') || '';
                var partSpec = record.get('part_spec') || '';
                
                // 将关键字转为大写，实现不区分大小写的模糊匹配
                var upperKeyword = keyword.toUpperCase();
                
                // 只要 图号、名称、规格 中任意一个包含关键字，就保留该记录
                return partCode.toUpperCase().indexOf(upperKeyword) !== -1 ||
                       partName.toUpperCase().indexOf(upperKeyword) !== -1 ||
                       partSpec.toUpperCase().indexOf(upperKeyword) !== -1;
            });
        }
    },

    // ====================== 【清除零件过滤】 ======================
    clearPartFilter: function(button) {
        var me = this;
        var win = me.getDictCPBomEdit();
        var grid = win.down('#partListGrid');
        var store = grid.getStore();
        
        // 清空搜索框
        win.down('#partSearchField').setValue('');
        // 清除 Store 的过滤条件，恢复显示全部数据
        store.clearFilter(); 
    }
});