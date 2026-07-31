Ext.define('XYDYOA.controller.MainController', {
	extend : 'Ext.app.Controller',
	views : ['Sysheader','Systree','Sysmain','component.TreeColumn','LoginWin','LoginForm','Viewport'],
	stores : ['Module'],
	models : ['Module'],
	refs: [{ref: 'sysHeader',selector: 'sysheader'},
		   {ref: 'sysMain',selector: 'sysmain'},
		   {ref: 'sysTree',selector: 'systree'},
		   {ref: 'loginWin', selector: 'loginwin'},
           {ref: 'loginForm', selector: 'loginform'}
    ],
	init : function() {
		var me = this;me.loginInfo={};
		this.control({
			
			'modulepanel' : {click : me.headerClick},
			'sysheader button[action=showNav]' : {click : me.showNavInfo},
			'sysheader button[action=reLogin]' : {click : me.reLogin},
			'sysheader button[action=exit]' : {click : me.exit},
			
			'sysheader menuitem[action=themeDefault]' : {click : me.themeDefault},
			'sysheader menuitem[action=themeGray]' : {click : me.themeGray},
			'sysheader menuitem[action=themeBlack]' : {click : me.themeBlack},
			
			'systree' : {afterrender : me.afterSystreeRender},
			'#navView' : {itemclick : me.showMainNav},
			'sysmain' : {afterrender : me.showDesk},
			
			'loginwin button[action=winreset]': {click: me.winReset},
            'loginwin button[action=winlogin]': {click: me.winLogin},
            'loginform textfield': {specialkey: me.enterPress}
		});
	},
    winReset: function() {
    	var form = this.getLoginForm();
    	form.form.reset();
    },
    winLogin: function() {
    	var me = this,loginForm = me.getLoginForm(),win = this.getLoginWin(),f = loginForm.getForm();
		if (f.isValid()) {
			f.submit({
				waitMsg : "正在登录，请等待...",
				waitTitle : "正在登录",
				clientValidation : true,
				url : 'login/login.action', // 调用 动作
				success : function(form, action) {
					loginForm.setLoading(false);
					if (action.result.success) {
						var loginSubSys;
						//loginForm.destroy(); // 关闭登录窗口显示；
						if(action.result.hasSubSys.length == 0){
							Ext.Msg.alert('提示', '您还没有被分配系统，请联系管理员！');
							return;
						}else if(action.result.hasSubSys.length == 1){
							loginSubSys = action.result.hasSubSys[0][0];
							Ext.Ajax.request({
								url: 'login/switchSubSys.action',
								params: {subSysId: loginSubSys},
								callback: function(option, success, response){
									if(success){
										var msg = Ext.decode(response.responseText);
										if(msg.success){
											Ext.Ajax.request({
												url: 'login/getLoginInfo',
												callback: function(action, success, response){
													if(success){
														var msg = Ext.decode(response.responseText);
														if(msg.success){
															me.saveCookInfo(msg);
															// 调用系统角色所属模块信息
															Ext.Ajax.request({
																url: 'login/getModuleTree',
																params : {
															                subSysId : Ext.util.Cookies.get('subSysId'),
																			roleId :   Ext.util.Cookies.get('roleId')
																},
																callback: function(action, success, response){
																	if(success){
																		if(msg.success === false){
																			Ext.Msg.alert('提示', '获取用户功能模块时发生错误，请刷新页面重试!');
																		}else{
																			me.loginInfo = response.responseText;
																			win.close();
    		        														Ext.create('XYDYOA.view.Viewport');
																		}
																	}else{
																		Ext.Msg.alert('提示', '获取用户功能模块时发生错误，请刷新页面重试!');
																	}
																}
															});
														}else{
															location.href="index.jsp";
														}
													}else{
														location.href="index.jsp";
													}
												}
											});
										}
									}else{
										Ext.Msg.alert('提示', '登录子系统失败，请联系管理员！');
										return;
									}
								}
							});
						}
					} else {
						Ext.Msg.alert('提示', '登录失败, 请检查用户名和密码', function(){
							loginForm.down('textfield[name=userId]').focus(true, 100);
						});
					}
				},
				failure : function(form, action) {
					loginForm.setLoading(false);
					Ext.Msg.alert('提示', '登录失败, 请检查用户名和密码', function(){
						loginForm.down('textfield[name=userId]').focus(true, 100);
					});
				},
				scope : me
			});
		}
    },
    //set cookies
    saveCookInfo : function(result){
		var cookies = Ext.util.Cookies;
		cookies.set('subSysId',result.auth.SUBSYS);
		cookies.set('hasSubSys',Ext.decode(result.auth.HASSUBSYS));
		cookies.set('roleId',result.auth.ROLEID);
		cookies.set('moduleIds',Ext.decode(result.auth.MODULEIDS));
		cookies.set('actionIds',Ext.decode(result.auth.ACTIONIDS));
		cookies.set('userId',result.auth.USERID);
		cookies.set('empSn',result.auth.EMPCODE);
		cookies.set('empName',result.auth.EMPNAME);
		cookies.set('deptCode',result.auth.DEPTCODE);
		cookies.set('deptName',result.auth.DEPTNAME);
		cookies.set('profile',result.profiles);
		cookies.set('auditUserId',result.auth.USERID);
		cookies.set('auditEmpSn',result.auth.EMPCODE);
		cookies.set('auditEmpName',result.auth.EMPNAME);
		cookies.set('sysParams',result.sysParams);
		
	},
	headerClick: function(){
		var me = this;
		me.getSysMain().setActiveTab('navPanel');
	},
	showNavInfo : function(button) {
		if (button.getText() == '隐藏导航') {
			button.setText('显示导航');
			Ext.getCmp("systree").hide();
		} else {
			button.setText('隐藏导航');
			Ext.getCmp("systree").show();
		}
	},
	reLogin : function(button) {
		Ext.Msg.confirm('提示','您确定要重新登录?', function(btn){
			if(btn == 'yes'){
				Ext.Ajax.request({
					url: 'login/logout',
					callback: function(action, success, response){
						location.href='index.jsp';
					}
				});
			}
		});
	},
	exit : function(button) {
		Ext.Msg.confirm('提示','您确定要退出本系统?', function(btn){
			if(btn == 'yes'){
				Ext.Ajax.request({
					url: 'login/logout',
					callback: function(action, success, response){
						window.open('', '_self');
						window.opener = null;
						open(location, '_self').close();
						//window.close();
					}
				});
			}
		});
	},
	themeDefault : function(button) {
	   var themeButton=Ext.getCmp('themeColor').setText('默认主题');
       Ext.util.CSS.swapStyleSheet("theme", "./extjs/ext4/resources/css/ext-all.css");
	},
	themeGray : function(button) {
		var themeButton=Ext.getCmp('themeColor').setText('灰色主题');
		Ext.util.CSS.swapStyleSheet("theme", "./extjs/ext4/resources/css/ext-all-gray.css");
	},
	
	themeBlack : function(button) {
		var themeButton=Ext.getCmp('themeColor').setText('黑色主题');
		Ext.util.CSS.swapStyleSheet("theme", "./extjs/ext4/resources/css/ext-all-access.css");
	},
	afterSystreeRender : function(systree){
		var me = this;
		Ext.Array.each(Ext.decode(me.loginInfo), function(record, index, records) {
			var subtree = Ext.create('Ext.tree.Panel', {
				id : 'subModule_'+ record.subsys_id +'_'+ record.module_id,
				iconCls:'tree_'+record.subsys_id+'_'+record.module_id,
				store : {
					type: 'tree',
					storeId: 'subModuleStore_'+ record.subsys_id +'_'+ record.module_id,
					model: 'XYDYOA.model.Module',
					root: {
						moduleId : record.module_id,
						moduleName : record.module_desc,
						children : record.children
					},
					folderSort : true
				},
				columns: [{ xtype: 'moduletreecolumn', dataIndex: 'moduleName', width: 180 }], 
				title: record.module_desc,
				collapsible: true,
				titleCollapse: true,
				hideCollapseTool: false,
				hideHeaders: true,
				rootVisible: false,
				width : 180,
				lines : false,
				listeners: {
					itemclick: function(view, record, item, index, e) {
						if(record.get('isLeaf')){
							me.loadModuleTab(record.get('subSysId'), record.get('moduleId'), record.get('moduleName'));
						}
					}
				}
			});
			systree.items.add(subtree);
		});
	},
	showMainNav : function(view, record){
		var me = this;
		if(record.get('isLeaf')){
			me.loadModuleTab(record.get('subSysId'), record.get('moduleId'), record.get('moduleName'));
		}else{
			me.uploadIcon(view, view.lastNode, record.get('subSysId'), record.get('moduleId'));
		}
	},
	loadModuleTab: function(subSysId, moduleId, moduleTitle) {
		var me = this,currModulePage;
		var sysmain = Ext.getCmp('sysmain');
		var currModuleId = subSysId +'_'+ moduleId;
		if(Ext.getCmp(currModuleId)){
			sysmain.setActiveTab(Ext.getCmp(currModuleId)); 
		}else{
			currModulePage = Ext.create('Ext.panel.Panel', {
				id : currModuleId,
				itemId : currModuleId,
				title : "<span style='color:blue;font-size:14px'>"+moduleTitle+"</span>",
				closable : true,
				layout : 'border',
			    listeners: { 
			         render: function(c) { 
			          c.body.on('mouseover', function() {currModulePage.setTitle("<span style='color:blue;font-size:14px'>"+moduleTitle+"</span>")});
			          c.body.on('mouseout', function() {currModulePage.setTitle("<span style='color:#46A3FF;font-size:14px'>"+moduleTitle)+"</span>"});                          
			      }}
			 });
			//异步加载 
			Ext.require("XYDYOA.controller."+currModuleId, function () {
				var curr_Controller = me.application.getController(currModuleId);
				curr_Controller.init(currModulePage);
				sysmain.add(currModulePage);
				sysmain.setActiveTab(currModulePage); 
	         }, me);
		}
	},
	showDesk : function(){
	   var me = this;
	   //Ext.TaskManager.start({ run: me.checkRunning, interval: 1000*60*60 });
		Ext.TaskManager.start({
			run : function() {
				sysTipsManage.setClock(Ext.Date.format(new Date(), 'Y-m-d H:i:s')+'   '+me.getSysDate());
			},
			interval : 1000
		});
		/*
		Ext.TaskManager.start({
			run : function() {
			 Ext.Ajax.request({  
                 url: 'jbpm/getRoleTasksCountAction.action',  
                 method:"POST",
                 params : {
				 	userId : Ext.util.Cookies.get('empSn')
				},
                 success:function(response, opts){  
                     var ret = Ext.JSON.decode(response.responseText);      //JSON对象化
                     if (ret.success){
                 				Ext.create('widget.uxNotification', {
             					title: '任务提醒',
             					position: 'br',
             					height : 300,
             					width : 300,
             					autoClose: true,
             					manager: 'sysmain',
             					iconCls: 'ux-notification-icon-information',
             					autoCloseDelay: 3000,
             					spacing: 20,
             					html: '您有<span style="font-weight:bold;color:red">'+ret.count+'</span>项任务未处理，请及时处理'
             				}).show();
                      }
                   }
			 })
			},
			interval : 1800000
		});*/
		moduleStore = Ext.create('Ext.data.TreeStore', {
			model: 'XYDYOA.model.Module',
			root: {
				moduleId : 'root',
				moduleName : '系统功能',
				children: Ext.decode(me.loginInfo)
			},
			folderSort : true
		});
		me.uploadIcon(Ext.getCmp('navView'), moduleStore.getRootNode(), '', 'root');

	},
	/** 更新桌面图标 */
	uploadIcon : function (view, lastNode, subSysId, moduleId){
		var currentNode =  null;
		if(moduleId=='root'){ // 根
			currentNode = lastNode;
		}else if(moduleId=='upper'){ // 返回上级
			currentNode = view.lastNode.parentNode;
		}else{ // 进入下级
			currentNode = lastNode.findChildBy(function(node){
				if(node.get('subSysId')==subSysId && node.get('moduleId')==moduleId){
					return true;
				}
			});
		}
		view.lastNode = currentNode;
		view.getStore().removeAll();
		currentNode.eachChild(function(node){
			var data = node.getData();
			data.moduleIcon = Ext.isEmpty(data.moduleIcon)?'css/images/nopic.png':data.moduleIcon;
			view.getStore().add(data);
		});
		if(currentNode.get('moduleId')!='root'){
			view.getStore().insert(0, {
				moduleId: 'upper',
				moduleName: '返回上级',
				moduleIcon: 'css/images/upper.png'
			});
		}
		// 设置当前路径
		view.ownerCt.setTitle(this.getPath(currentNode, []).join(' > '));
	},
	/** 获取当前路径 */
	getPath : function (node, path){
		path = [node.get('moduleName')].concat(path);
		if(node.get('moduleId')=='root'){
			return path;
		}else{
			return this.getPath(node.parentNode, path);
		}
	},
	getSysDate : function (){
			var week;
			if(new Date().getDay()==0){week="星期日"};
			if(new Date().getDay()==1){week="星期一"};
			if(new Date().getDay()==2){week="星期二"};
			if(new Date().getDay()==3){week="星期三"};
			if(new Date().getDay()==4){week="星期四"};
			if(new Date().getDay()==5){week="星期五"};
			if(new Date().getDay()==6){week="星期六"};
			return week;
	},
	// 检测用户的运行状态
	checkRunning : function (){
		if(isLogin){
			Ext.Ajax.request({
				url: 'login/checkRunning',
				callback: function(action, success, response){
					if(success){
						var msg = Ext.decode(response.responseText);
						if(!msg.success || !msg.isRunning){
							isLogin = false;
							Ext.Msg.alert('提示', '您的登录信息已过期请重新登录', function(btn){ location.reload(); });
						}
					}
				}
			});
		}
	},
	//回车获得焦点
	enterPress:function(field, e){
		var me = this;
        if (e.getKey() == e.ENTER) {
        	if(field.name=='userId'){
        		field.up('form').getForm().findField('password').focus();
        	}else{
        		me.winLogin();
        	}
        }
    }
});