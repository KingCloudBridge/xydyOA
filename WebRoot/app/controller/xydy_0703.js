Ext.define('XYDYOA.controller.xydy_0703', {
	extend : 'Ext.app.Controller',
	views : ['sysMgr.RoleModuleList','sysMgr.RoleModuleForm','sysMgr.ModuleForm'],
	stores : ['Role','RoleModule'],
	models : ['Role','RoleModule'],
	refs : [{
		ref : "roleModuleList",
		selector : "rolemodulelist"
	  },{
		ref : "roleModuleForm",
		selector : "rolemoduleform"
	  },{
		ref : "moduleForm",
		selector : "moduleform"
	  }],
	init : function(currModulePage) {
		var me = this;
		currModulePage.add(Ext.widget('rolemodulelist'),Ext.widget('rolemoduleform'));
		me.getRoleModuleList().down('button[action=refresh]').on('click',me.refresh,me);
		me.getRoleModuleList().down('button[action=saveRole]').on('click',me.saveRole,me);
		me.getRoleModuleList().on('itemclick',me.processItemClick,me);
		me.getRoleModuleForm().on('afterrender',me.afterrender,me);
		this.control({
		});
	},
	refresh : function(button) {
		var me = this;
		me.getRoleStore().load();
		me.resetForm();
	},
	afterrender : function(mainForm){
		var me = this;
		me.getRoleModuleStore().load({callback: function(){
			//这一步位置应该引起注意
			mainForm.items.add(Ext.widget("moduleform"));
			Ext.getCmp('xydy-07-03-allCheck').on('change',me.checkAll,me);
			Ext.getCmp('xydy-07-03-allInvert').on('change',me.checkInvert,me);
			me.fillModuleForm(me.getRoleModuleStore().getRootNode(), Ext.getCmp('modulePanel'), 5);
			mainForm.doLayout();
		}});
	},
	// 重置表单
	resetForm : function (){
		var form = Ext.getCmp('roleModuleForm');
		var roleId = form.getForm().findField('roleId');
		roleId.setValue('');
		roleId.resetOriginalValue();
		Ext.Array.each(form.query('checkbox'), function(field){
			field.setValue(false);
			field.resetOriginalValue();;
		});
	},
	// 保存角色
	saveRole : function (button){
		var me = this;
		var form = Ext.getCmp('roleModuleForm').getForm();
		var url = 'user/role/editRoleModule.action';
		if(Ext.isEmpty(form.findField('roleId').getValue())){
			Ext.Msg.alert('提示','请先从左边列表选择一个角色!');
			return;
		}
		if(!form.isDirty()){
			Ext.Msg.alert('提示','您没有修改该角色内容，不需要保存!');
			return;
		}
		if(!form.isValid()){
			return;
		}
		var submitValue = form.getValues();
		var moduleIds = submitValue.moduleIds;
		var roleId = submitValue.roleId;
		Ext.Ajax.request({
			url: url,
			params: { subSysId: Ext.util.Cookies.get('subSysId'), roleId: roleId, moduleIds: moduleIds},
			callback: function(options, success, response){
				if(!success){
					Ext.Msg.alert('提示','保存信息出错!');
					return;
				}
				form.getFields().each(function(field){
					field.resetOriginalValue();
				});
				me.getRoleStore().load();
				var sign = "<span style='color:green;font-weight:bold;'>保存角色成功</span>";
				sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
			}
		});
	},
	// 处理Grid单击事件，加载角色权限到表单
	processItemClick:function ( view, record, item, index, e){
		var me = this;
		var subsysId = Ext.util.Cookies.get('subSysId');
		Ext.Ajax.request({
			url: 'user/role/getModuleId',
			params: {subSysId: subsysId, roleId: record.get('role_id')},
			callback: function(option, success, response){
				if(success){
					var form = Ext.getCmp('roleModuleForm').getForm();
					var moduleIds = Ext.decode(response.responseText);
					Ext.Array.each(form.owner.query('checkbox'), function(field){
						field.setValue(false);
						field.resetOriginalValue();
					});
					Ext.Array.each(moduleIds[subsysId], function(moduleId, index){
						var moduleBox = Ext.getCmp('moduleBox_'+ subsysId +'_'+ moduleId);
						if(moduleBox){
							moduleBox.setRawValue(true);
							moduleBox.lastValue = moduleBox.checked;  // 这个有点意思
							moduleBox.resetOriginalValue();
						}
					});
					Ext.Array.each(moduleIds['XYDYCore'], function(moduleId, index){
						var moduleBox = Ext.getCmp('moduleBox_XYDYCore_'+ moduleId);
						if(moduleBox){
							moduleBox.setRawValue(true);
							moduleBox.lastValue = moduleBox.checked;  // 这个有点意思
							moduleBox.resetOriginalValue();
						}
					});
					var roleId = form.findField('roleId');
					roleId.setValue(record.get('role_id'));
					roleId.resetOriginalValue();
					
					var allCheck = form.findField('xydy-07-03-allCheck');
					if(form.owner.query('checkbox[name=moduleIds][checked=false]').length == 0){
						allCheck.setRawValue(true);
						allCheck.lastValue = allCheck.checked;
					}else{
						allCheck.setRawValue(false);
						allCheck.lastValue = allCheck.checked;
					}
					var sign = "<span style='color:green;font-weight:bold;'>加载角色权限成功</span>";
					sysTipsManage.oaStatusInfo(sign,Ext.getCmp('sys-main-status-bar'));
				}else{
					Ext.Msg.alert('提示','加载角色权限出错!');
				}
			}
		});
	},
	fillModuleForm : function(rootNode, panel, columns){
		var me = this;
		var hasChildModules = new Array();
		var noChildModules = new Array();
		for(var i=0; i<rootNode.childNodes.length; i++){
			var child = rootNode.getChildAt(i);
			var spaceCols = child.getDepth()-1;
			if(child.get('leaf')){
		        noChildModules.push(child);
			} else {
				hasChildModules.push(child);
			}
		}
		for(var j=0; j<noChildModules.length; j++){
			if(spaceCols > 0){
				panel.items.add(Ext.create('Ext.Component',{colspan: spaceCols,width:80,cellCls: 'module-cell'}));
			}
			for(var k=0; k<columns-spaceCols; k++,j++){
				if(j>=noChildModules.length){
					break;
				}
				var parentId = noChildModules[j].get('parent_id')
				parentId = Ext.isEmpty(parentId) ? '' : 'moduleBox_'+ noChildModules[j].get('subsys_id') +'_'+ parentId;
				panel.items.add(Ext.create('Ext.form.field.Checkbox',{
					name: 'moduleIds',
					id: 'moduleBox_'+ noChildModules[j].get('subsys_id') +'_'+ noChildModules[j].get('module_id'),
					parent: parentId,
					children: [],
					boxLabel: noChildModules[j].get('module_desc'),
					inputValue: noChildModules[j].get('subsys_id') +'_'+ noChildModules[j].get('module_id'),
					cellCls: 'module-cell',
					listeners: { change: me.handleChange }
				}));
			}
			j--;
		}
		if(noChildModules.length%(columns-spaceCols) > 0){
			panel.items.add(Ext.create('Ext.Component',{colspan: (columns-(noChildModules.length%(columns-spaceCols))-spaceCols),width:80,cellCls: 'module-cell'}));
		}
		for(var k=0; k<hasChildModules.length; k++){
			if(spaceCols > 0){
				panel.items.add(Ext.create('Ext.Component',{colspan: spaceCols,width:80,cellCls: 'module-cell'+(spaceCols+1)}));
			}
			
			var parentId = hasChildModules[k].get('parent_id')
			parentId = Ext.isEmpty(parentId) ? '' : 'moduleBox_'+ hasChildModules[k].get('subsys_id') +'_'+ parentId;
			
			var childrenId = new Array();
			for(var i=0; i<hasChildModules[k].childNodes.length; i++){
				childrenId.push('moduleBox_'+ hasChildModules[k].getChildAt(i).get('subsys_id') +'_'+ hasChildModules[k].getChildAt(i).get('module_id'));
			}
			panel.items.add(Ext.create('Ext.form.field.Checkbox',{
				colspan: (columns-spaceCols),
				name: 'moduleIds',
				id: 'moduleBox_'+ hasChildModules[k].get('subsys_id') +'_'+ hasChildModules[k].get('module_id'),
				parent: parentId,
				children: childrenId, 
				boxLabel: hasChildModules[k].get('module_desc'),
				inputValue: hasChildModules[k].get('subsys_id') +'_'+ hasChildModules[k].get('module_id'),
				cellCls: 'module-cell'+(spaceCols+1),
				listeners: { change: me.handleChange }
			}));
			me.fillModuleForm(hasChildModules[k], panel, columns);
		}		
	},
	// 全选
	checkAll:function checkAll(checkbox, newValue, oldValue){
		var moduleBoxs = checkbox.up('form').query('checkbox[name="moduleIds"]');
		if(newValue){
			Ext.Array.each(moduleBoxs, function(checkbox, index, moduleBoxs){
				checkbox.setRawValue(true);
				checkbox.lastValue = checkbox.checked;
			});
		} else {
			Ext.Array.each(moduleBoxs, function(checkbox, index, moduleBoxs){
				checkbox.setRawValue(false);
				checkbox.lastValue = checkbox.checked;
			});
		}
	},
	// 反选
	checkInvert:function (checkbox, newValue, oldValue){
		var moduleBoxs = checkbox.up('form').query('checkbox[name="moduleIds"]');
		Ext.Array.each(moduleBoxs, function(checkbox, index, moduleBoxs){
			checkbox.setRawValue(!checkbox.checked);
			checkbox.lastValue = checkbox.checked;
		});
		var form = Ext.getCmp('roleModuleForm');
		var allCheck = form.getForm().findField('xydy-07-03-allCheck');
		if(form.query('checkbox[name=moduleIds][checked=false]').length == 0){
			allCheck.setRawValue(true);
			allCheck.lastValue = allCheck.checked;
		}else{
			allCheck.setRawValue(false);
			allCheck.lastValue = allCheck.checked;
		}
	},
	// 处理权限选择框值变化事件
	handleChange:function (checkbox, newValue, oldValue){
		if(newValue){
			if(!Ext.isEmpty(checkbox.parent)){
				Ext.getCmp(checkbox.parent).setValue(true);
			}
			var flag = false;
			for(var i=0; i<checkbox.children.length; i++){
				if(Ext.getCmp(checkbox.children[i]).getValue()){
					flag = true;
					break;
				}
			}
			if(!flag){
				for(var i=0; i<checkbox.children.length; i++){
					Ext.getCmp(checkbox.children[i]).setValue(true);
				}
			}
		}else{
			for(var i=0; i<checkbox.children.length; i++){
				Ext.getCmp(checkbox.children[i]).setValue(false);
			}
		}
		var form = Ext.getCmp('roleModuleForm');
		var allCheck = form.getForm().findField('xydy-07-03-allCheck');
		if(form.query('checkbox[name=moduleIds][checked=false]').length == 0){
			allCheck.setRawValue(true);
			allCheck.lastValue = allCheck.checked;
		}else{
			allCheck.setRawValue(false);
			allCheck.lastValue = allCheck.checked;
		}
	}
});