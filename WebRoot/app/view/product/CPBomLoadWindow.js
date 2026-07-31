/**
 * 从BOM加载零件弹窗
 */
Ext.define('XYDYOA.view.product.CPBomLoadWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.cpbomloadwindow',
    width: 550,
    height: 220,
    modal: true,
    title: '从BOM加载零件',
    layout: 'fit',

    initComponent: function () {
        var me = this;

        me.productStore = Ext.create('Ext.data.Store', {
            fields: ['code', 'name', 'bom_version'], // 新增bom_version字段
            data: []
        });

        me.items = [{
            xtype: 'form',
            itemId: 'bomForm',
            frame: true,
            layout: 'column',
            defaults: {
                labelWidth: 80,
                margin: '10 10',
                width: 480
            },
            items: [{
                xtype: 'combobox',
                name: 'product_name',
                fieldLabel: '产品名称',
                allowBlank: false,
                store: me.productStore,
                valueField: 'code',
                displayField: 'name',
                editable: false,
                queryMode: 'local', // 本地模式，必加
                colspan: 2,
                listeners: {
                    select: function (combo, records) {
                        var record = records[0];
                        var form = combo.up('form');
                        // 同时回填编码 + 当前选中对应的bom_version
                        form.down('[name=product_code]').setValue(record.get('code'));
                        form.down('[name=bom_version]').setValue(record.get('bom_version'));
                    },
                    beforeexpand: function(combo){
                        combo.getStore().reload();
                    }
                }
            }, {
                xtype: 'displayfield',
                fieldLabel: '产品编码',
                name: 'product_code',
                colspan: 2
            }, {
                xtype: 'displayfield',
                fieldLabel: 'BOM版本',
                name: 'bom_version',
                value: '',
                colspan: 2
            }]
        }];

        me.buttons = [{
            text: '确定加载',
            action: 'confirmBomLoad'
        }, {
            text: '取消',
            handler: function (btn) {
                btn.up('window').close();
            }
        }];

        me.callParent(arguments);

        me.on('show', function () {
            Ext.Ajax.request({
                url: 'product/getCPBomListAction.action',
                method: 'POST',
                params: {
                    start: 0,
                    limit: 9999
                },
                success: function (response) {
                    var data = Ext.decode(response.responseText);
                    var result = data.result || [];
                    var uniqueMap = {};
                    var uniqueList = [];

                    Ext.each(result, function (item) {
                        var code = item[1];         // product_code
                        var name = item[2];         // product_name
                        var bomVersion = item[8];    // ⚠️【重要】改成你接口bom_version对应的数组下标

                        if (!name) return;
                        // 去重规则：名称+版本联合唯一，同名不同版本都会保留
                        var uniqueKey = name + "|" + bomVersion;

                        if (!uniqueMap[uniqueKey]) {
                            uniqueMap[uniqueKey] = true;
                            uniqueList.push({
                                code: code,
                                name: name + '【' + bomVersion + '】', // 下拉展示名称+版本
                                bom_version: bomVersion
                            });
                        }
                    });

                    me.productStore.loadData(uniqueList);
                }
            });
        });
    }
});