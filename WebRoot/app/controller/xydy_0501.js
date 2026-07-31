Ext.define('XYDYOA.controller.xydy_0501', {
			extend : 'Ext.app.Controller',
			views : ['dict.DictCacheList'],
			stores : ['DictCache','Public'],
			models : ['DictCache','Public'],
			refs : [{
					ref : "dictCacheList",
					selector : "dictcachelist"
					}],
			//添加事件
			init : function(currModulePage) {
				var me = this;
				currModulePage.add(Ext.widget('dictcachelist'));
				me.getDictCacheList().down('button[action=refresh]').on('click',me.refresh,me);
				me.getDictCacheList().down('button[action=syncall]').on('click',me.syncall,me);
				me.getDictCacheList().on('cellclick',me.syncDict,me);
				this.control({
				});
			},
			//刷新
			refresh : function(button) {
				var me = this;
				me.getDictCacheStore().load();
			},
			//同步所有
			syncall : function(button) {
				me = this;
				mainGrid = me.getDictCacheList();
				var store = mainGrid.getStore();
				var count = store.getCount();
				var column = Ext.getCmp('operation');
				for(var i=0; i<count; i++){
					var cell = mainGrid.view.getCell(store.getAt(i), column);
					cell.dom.querySelector('div').innerHTML = '<a style="color:blue;font-weight:bolder;cursor:pointer">正在更新...</a>';
				}
				Ext.Ajax.request({
					url: 'zd/cacheDictBean.action',
					params: { dictId: 'all'},
					callback: function(option, success, response){
						var flag = Ext.decode(response.responseText);
						for(var i=0; i<flag.length; i++){
							var cell = mainGrid.view.getCell(store.getAt(i), column);
							if(flag[i]){
								cell.dom.querySelector('div').innerHTML = '<a style="color:green;font-weight:bolder;cursor:pointer">同步成功</a>';
							}else{
								cell.dom.querySelector('div').innerHTML = '<a style="color:red;font-weight:bolder;cursor:pointer">同步失败</a>';
							}
						}
					}
				});
			},
			syncDict : function(table, td, cellIndex, record, tr, rowIndex, e){
				var me =this;
				if(me.getDictCacheList().columns[cellIndex].getId() == 'operation'){
						td.children[0].innerHTML = '<a style="color:blue;font-weight:bolder;cursor:pointer">正在同步...</a>';
						Ext.Ajax.request({
							url: 'zd/cacheDictBean.action',
							params: { dictId: record.get('id')},
							callback: function(option, success, response){
								if(Ext.decode(response.responseText)[0]){
									td.children[0].innerHTML = '<a style="color:green;font-weight:bolder;cursor:pointer">同步成功</a>';
								}else{
									td.children[0].innerHTML = '<a style="color:red;font-weight:bolder;cursor:pointer">同步失败</a>';
								}
							}
						});
					}
			}
			
});