Ext.ns('XYDYOA','XYDYOA.LoginInfo');
XYDYOA.LoginInfo = (function(){	
	var subSysId;		// 子系统Id
	var hasSubSys;
	var userId;			// 登录用户Id
	var empSn;			// 登录员工Id
	var empName;		// 登录员工名字
	var deptCode;		// 登录员工科室代码
	var deptName;		// 登录员工科室名称
	var profile = {};		// 用户配置
	var roleId;			// 登录用户角色Id
	var moduleIds;		// 登录用户模块集合
	var actionIds;		// 登录用户权限集合
	var auditUserId;	// 审核人Id
	var auditEmpSn;		// 审核人员工Id
	var auditEmpName;   // 审核人员工名字
	var sysParams = {}; //系统参数配置
	var reagentConfig = {};		// 试剂系统相关配置
	var sysTreeData;
	return {
		getSubSysId: function(){
			return subSysId;
		},
		getHasSubSys: function(){
			return hasSubSys;
		},
		getUserId: function(){
			return userId;
		},
		getEmpSn: function(){
			return empSn;
		},
		getEmpName: function(){
			return empName;
		},
		getDeptCode: function(){
			return deptCode;
		},
		getDeptName: function(){
			return deptName;
		},
		getProfile: function(subSysId, param){
			if(arguments.length == 0){
				return profile;
			}else if(arguments.length == 1){
				return profile[param];
			}
			return profile[subSysId][param];
		},
		getSysParams:function(subSysId,param){
		   if(arguments.length == 0){
				return sysParams;
			}else if(arguments.length == 1){
				return sysParams[param];
			}
			return sysParams[subSysId][param];
		},
		getRoleId: function(){
			return roleId;
		},
		getAuditUserId: function(){
			return Ext.isEmpty(auditUserId)?userId:auditUserId;
		},
		getAuditEmpSn: function(){
			return Ext.isEmpty(auditEmpSn)?empSn:auditEmpSn;
		},
		getAuditEmpName: function(){
			return Ext.isEmpty(auditEmpName)?empName:auditEmpName;
		},
		getReagentConfig: function(param){
			if(arguments.length == 0){
				return reagentConfig;
			}
			return reagentConfig[param];
		},
		getActionIds : function(){
			return actionIds;
		},
		getSysTreeData : function(){
			return sysTreeData;
		},
	    setSubSysId: function(subSysIdP){
		  subSysId=subSysIdP;
	    },
	    setHasSubSys: function(hasSubSysP){
	    	hasSubSys=hasSubSysP;
	    },
	    setUserId: function(userIdP){
		  userId=userIdP;
	    },
	    setEmpSn: function(empSnP){
		  empSn=empSnP;
	    },
	    setEmpName: function(empNameP){
		  empName=empNameP;
	    },
	    setDeptCode: function(deptCodeP){
			  deptCode=deptCodeP;
	    },
	    setDeptName: function(deptNameP){
	    	deptName=deptNameP;
	    },
	    setProfile: function(profileP){
	    	profile=profileP;
	    },
	    setSysParams:function(systemParams){
	      sysParams=systemParams;
	    }, 
	    setRoleId: function(roleIdP){
		  roleId = roleIdP;
	    },
	    setAuditUserId: function(auditUserIdP){
	    	auditUserId=auditUserIdP;
	    },
	    setAuditEmpSn: function(auditEmpSnP){
	    	auditEmpSn=auditEmpSnP;
	    },
	    setAuditEmpName: function(auditEmpNameP){
		  auditEmpName = auditEmpNameP;
	    },
	    setModuleIds: function(moduleIdsP){
	    	moduleIds = moduleIdsP;
	    },
	    setActionIds: function(actionIdsP){
	    	actionIds = actionIdsP;
	    },
	    setSysTreeData : function(sysTreeDataP){
			sysTreeData = sysTreeDataP;
		},
	    setReagentConfig: function(config){
	    	reagentConfig = config;
	    },
	    hasPurview: function(subSysId,moduleId){
	    	if(Ext.isEmpty(moduleIds[subSysId])){
	    		return false;
	    	}
	    	return Ext.Array.contains(moduleIds[subSysId], moduleId);
	    }    
	}
}());
