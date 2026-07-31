package service;

import java.util.List;

import xtwh.XtRole;

/**
 * 角色管理
 * @author shiyiyong 2012,08,08
 *
 */
public interface RoleService {

	/**
	 * 角色列表
	 * @param subSysId
	 * @return
	 */
	public List<XtRole> list(String subSysId);

	/**
	 * 删除角色
	 * @param roleIds
	 * @param subSysId
	 */
	public Boolean delete(String subSysId, String[] roleIds);

	/**
	 * 更新角色
	 * @param role
	 * @param newModuleIds
	 */
	public Boolean update(XtRole role);

	/**
	 * 保存角色
	 * @param role
	 * @param newModuleIds
	 */
	public Boolean save(XtRole role);

	/**
	 * 取得角色ID
	 * @param subSysId
	 * @param username
	 * @return
	 */
	public String getRoleId(String subSysId, String username);
	
	/**
	 * 编辑角色权限
	 * @param subSysId	
	 * @param roleId
	 * @param newModuleIds
	 * @return
	 */
	public Boolean editRoleModule(String subSysId, String roleId, String[] newModuleIds);

}
