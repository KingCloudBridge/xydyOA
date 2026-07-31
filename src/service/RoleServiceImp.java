package service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import xtwh.XtRole;
import dao.CommonDao;
import dao.ModuleDao;
import dao.RoleDao;

public class RoleServiceImp implements RoleService{

	private RoleDao roleDao;
	private ModuleDao moduleDao;
	private CommonDao commonDao;

	public void setRoleDao(RoleDao roleDao) {
		this.roleDao = roleDao;
	}
	public void setModuleDao(ModuleDao moduleDao) {
		this.moduleDao = moduleDao;
	}
	public void setCommonDao(CommonDao commonDao) {
		this.commonDao = commonDao;
	}
	
	@Override
	public List<XtRole> list(String subSysId) {
		return roleDao.list(subSysId);
	}

	@Override
	public Boolean delete(String subSysId, String[] roleIds) {
		roleDao.delete(subSysId, roleIds);
		return true;
	}

	@Override
	public Boolean save(XtRole role) {
		role.setRole_id(commonDao.getNewId("max_role_id")+"");
		roleDao.save(role);
		return true;
	}

	@Override
	public Boolean update(XtRole role) {
		roleDao.update(role);
		return true;
	}
	
	@Override
	public Boolean editRoleModule(String subSysId, String roleId, String[] newModuleIds) {
		// 取得前台传过来的当前登录系统模块Id和xydy的模块ID
		List<String> currModuleIds = new ArrayList<String>();
		List<String> coreModuleIds = new ArrayList<String>();
		for(String moduleId : newModuleIds){
			String[] module = moduleId.split("_");
			if("xydy".equals(module[0])){
				coreModuleIds.add(module[1]);
			}else{
				currModuleIds.add(module[1]);
			}
		}
		// 保存当前系统模块修改
		List<String> originalIds = Arrays.asList(moduleDao.getModuleIds(subSysId, roleId));
		List<String> plusIds = new ArrayList<String>(currModuleIds);
		plusIds.removeAll(originalIds);
		List<String> minusIds = new ArrayList<String>(originalIds);
		minusIds.removeAll(currModuleIds);
		if(plusIds.size()>0){
			roleDao.addRoleModules(subSysId, roleId, plusIds.toArray(new String[]{}));
		}
		if(minusIds.size()>0){
			roleDao.removeModules(subSysId, roleId, minusIds.toArray(new String[]{}));
		}
		// 保存xydy系统模块修改
		if(coreModuleIds.size()>0){
			originalIds = Arrays.asList(moduleDao.getModuleIds("xydy", roleId));
			plusIds = new ArrayList<String>(coreModuleIds);
			plusIds.removeAll(originalIds);
			minusIds = new ArrayList<String>(originalIds);
			minusIds.removeAll(coreModuleIds);
			if(plusIds.size()>0){
				roleDao.addRoleModules("xydy", roleId, plusIds.toArray(new String[]{}));
			}
			if(minusIds.size()>0){
				roleDao.removeModules("xydy", roleId, minusIds.toArray(new String[]{}));
			}
		}
		
		return true;
	}
	
	@Override
	public String getRoleId(String subSysId, String username) {
		return roleDao.getRoleId(subSysId, username);
	}
	
}
