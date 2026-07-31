package dao;

import java.util.List;

import xtwh.XtRole;

/**
 * 角色管理
 * 
 * @author fangshaolei 2012,08,08
 * 
 */
public interface RoleDao
{
	
	/**
	 * 角色列表
	 * 
	 * @param subSysId
	 * @return
	 */
	public List<XtRole> list(String subSysId);
	
	/**
	 * 删除角色
	 * 
	 * @param subSysId
	 * @param substring
	 */
	public Boolean delete(String subSysId, String[] roleIds);
	
	/**
	 * 保存角色
	 * 
	 * @param role
	 */
	public Boolean save(XtRole role);
	
	/**
	 * 为角色添加模块
	 * 
	 * @param subsysId
	 * @param roleId
	 * @param substring
	 */
	public Boolean addRoleModules(String subsysId, String roleId, String[] newModuleIds);
	
	/**
	 * 为角色减去模块
	 * 
	 * @param subsysId
	 * @param roleId
	 * @param substring
	 */
	public Boolean removeModules(String subsysId, String roleId, String[] minusModules);
	
	/**
	 * 修改角色
	 * 
	 * @param role
	 */
	public void update(XtRole role);
	
	/**
	 * 获取角色Id
	 * 
	 * @param subSysId
	 * @param userId
	 * @return
	 */
	public String getRoleId(String subSysId, String userId);
	
}
