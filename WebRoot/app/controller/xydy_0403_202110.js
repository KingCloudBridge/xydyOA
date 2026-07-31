Ext.define('XYDYOA.controller.xydy_0403', {
			extend : 'Ext.app.Controller',
			views : ['financial.StatisForm'],

			refs : [{
					  ref : "statisForm",
					  selector : "statisform"
				   }],
			init : function(currModulePage) {
				var me = this;
				currModulePage.add(Ext.widget('statisform'));
				me.getStatisForm().down('button').on('click',me.save,me);
				me.getStatisForm().on('afterrender',me.afterrender,me);
				this.control({});
			},
			afterrender:function(panel){
				var me = this;
				var requestConfig = {
					clientValidation : true,
					url : 'financial/getStatisMessageAction.action',
					method : 'POST',
					callback : function(options, success, response) {
						var msg = '';
						msg = response.responseText;
						if (success) {
							var text =  Ext.JSON.decode(msg);
							if (text.count>=1) {
								Ext.Msg.alert('提示', '不允许重复提交！');
								me.getStatisForm().down('button').setDisabled(true);
							}
						} else {
							Ext.Msg.alert('提示', '连接错误，请刷新页面重新再试');return;
						}
					}
				}
				Ext.Ajax.request(requestConfig);
			},
			save : function(button) {
				var me = this; 
				var form = me.getStatisForm().down('form');
				if(!form.getForm().isValid()) 
		        { 
			        Ext.Msg.alert("系统提示","请把数据填充完整!"); 
			        return ; 
		        } 
				var data = form.getValues();
				
				var str09="";
				var str27="";
				
				var str28="";
				var str29="";
				
				var str31="";
				
				for(var i=0;i<data.A09.length;i++)
				{
					str09 += data.A09[i];
				}
				data.A09 = str09;

				for(var i=0;i<data.A27.length;i++)
				{
					str27 += data.A27[i];
				}
				data.A27 = str27;
				for(var i=0;i<data.A28.length;i++)
				{
					str28 += data.A28[i];
				}
				data.A28 = str28;
				for(var i=0;i<data.A29.length;i++)
				{
					str29 += data.A29[i];
				}
				data.A29 = str29;
				for(var i=0;i<data.A31.length;i++)
				{
					str31 += data.A31[i];
				}
				data.A31 = str31;
				//因为后台是用逗号进行的分隔，所以前台不能出现英文的逗号 在此对英文符号进行了替换
				data.B21 = data.B21.split(',').join('，');
				data.B22 = data.B22.split(',').join('，');
				var jsonData = Ext.encode(data);
				form.getForm().submit({
					clientValidation : true,
					url : 'financial/statisMessageSaveAction.action',
					params : {jsonString : jsonData},
					method : 'POST',
					waitMsg : '数 据 载 入 中.......',
					successProperty : 'success',
					success : function(form, action) {
						//Ext.Msg.alert('提示', '提交成功');
						me.getStatisForm().down('button').setDisabled(true);
						me.getStatisForm().down('button').setText('<p style="font-size:30px;color:green">恭喜您，提交成功！</p>');
					},
					failure : function(form, action) {
						if (action.failureType == 'server') {
							Ext.Msg.alert('提示', '保存失败,服务器端错误');
						}
						if (action.failureType == 'connect') {
							Ext.Msg.alert('连接错误', '指定路径连接错误!');
						}
						if (action.failureType == 'client') {
							Ext.Msg.alert('提示', '数据错误，非法提交');
						}
					}
				});
			}
});