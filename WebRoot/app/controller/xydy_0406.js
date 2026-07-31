Ext.define('XYDYOA.controller.xydy_0406', {
			extend : 'Ext.app.Controller',
			views : ['financial.TicketList'],
			stores : ['Ticket','DeptData','EmployeeData','Public'],
			models : ['Ticket','Common','Public'],
			requires: [
					   'XYDYOA.store.DeptData',
		               'XYDYOA.store.EmployeeData'
		              ],
			refs : [{ref : "ticketList",
					 selector : "ticketlist"}
					],
			init : function(currModulePage) {
				var me = this;
				currModulePage.add(Ext.widget('ticketlist'));
				me.getTicketList().down('button[action=query]').on('click',me.query,me);
				me.getTicketList().down('button[action=exportt]').on('click',me.exportt,me);
				this.control({
				});
			},
			//查询
			query : function(button){
				var me=this;
				var submitValue = me.getTicketList().down('form').getValues();
				var jsonData = Ext.JSON.encode(submitValue);
				me.getTicketStore().on('beforeload', function (store, options) {
			        var new_params = {jsonString: jsonData};
			        Ext.apply(store.proxy.extraParams, new_params);
			    });
				me.getTicketStore().load();
			},
			exportt : function(button) {
				var me = this;
				if(me.getTicketStore().totalCount == 0){
					Ext.Msg.alert('提示', '记录为空');
					return;
				}
				var submitValue = me.getTicketList().down('form').getValues();
				var json = Ext.JSON.encode(submitValue);
				var fileTitle = encodeURI(encodeURI('订票明细记录'));
				var url = "financial/excelTicketAction.action?";
				var para = "ticketId="+fileTitle+"&jsonString=" + json;
				window.open("../xydyOA/" + url + para, "_blank");
			}
});